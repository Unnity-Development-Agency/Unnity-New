import Image from "next/image";
import "./service-theme.css";

// The shared header and footer sit outside main. Scope their colour to this
// route so navigating away restores the site palette without client effects.
export default function ServiceTheme({ theme }) {
  return (
    <style>{`
      body:has(main.service-themed) {
        --service-shell: color-mix(in srgb, ${theme.style["--hero-ink"]} 63%, #070d20);
      }
    `}</style>
  );
}

export function ServiceMark({ mark }) {
  if (!mark) return null;
  return (
    <>
      {/* Extract the coloured letter from the square marketplace icons. */}
      {["meesho", "blinkit"].includes(mark.id) && (
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="service-mark" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={mark.id === "meesho"
              ? "0 0 0 0 .41  0 0 0 0 .016  0 0 0 0 .345  0 1.65 0 0 0"
              : "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -1.1 0 0 0 1.1"} />
          </filter>
        </svg>
      )}
      <Image className={"service-mark-" + mark.id} src={mark.src} alt="" unoptimized width={38} height={38} />
    </>
  );
}
