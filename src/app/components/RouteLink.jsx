"use client";

import Link, { useLinkStatus } from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

function PendingRoute() {
  const { pending } = useLinkStatus();
  // The originating menu can be hidden as soon as its link is clicked.
  return pending ? createPortal(
    <span data-route-pending="" role="status" aria-label="Opening page" />,
    document.body
  ) : null;
}

// Large lists stay cold until a particular destination is likely to be used.
// Full prefetch includes the URL-specific page under partialPrefetching.
export default function RouteLink({ href, children, eager = false, ...props }) {
  const [target, setTarget] = useState(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), [href]);

  function warm() {
    clearTimeout(timer.current);
    const connection = navigator.connection;
    if (connection?.saveData || /2g/.test(connection?.effectiveType)) return;
    setTarget(href);
  }

  return (
    <Link {...props} href={href} prefetch={target === href ? true : eager ? null : false}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") timer.current = setTimeout(warm, 65);
      }}
      onPointerLeave={() => clearTimeout(timer.current)}
      onFocus={warm}
      onPointerDown={warm}
    >
      {children}
      <PendingRoute />
    </Link>
  );
}
