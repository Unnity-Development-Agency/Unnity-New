"use client";
import { useEffect, useRef, useState } from "react";

export default function ServiceCapabilities({ service }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const host = root.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 900px) and (min-height: 700px)");
    let frame;
    function update() {
      frame = null;
      const enhanced = desktop.matches && !motion.matches;
      host.dataset.scroll = String(enhanced);
      if (!enhanced) return;
      const rect = host.getBoundingClientRect();
      const distance = host.offsetHeight - innerHeight + 95;
      const progress = Math.max(0, Math.min(1, (95 - rect.top) / distance));
      host.style.setProperty("--cap-progress", progress);
      setActive(Math.min(3, Math.floor(progress * 4)));
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule(); window.addEventListener("scroll", schedule, { passive: true }); window.addEventListener("resize", schedule); motion.addEventListener("change", schedule); desktop.addEventListener("change", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); motion.removeEventListener("change", schedule); desktop.removeEventListener("change", schedule); };
  }, []);
  function jump(index) {
    const host = root.current;
    if (host.dataset.scroll === "true") {
      const distance = host.offsetHeight - innerHeight + 95;
      window.scrollTo({ top: window.scrollY + host.getBoundingClientRect().top - 95 + distance * ((index + .15) / 4), behavior: "smooth" });
    } else document.getElementById(`capability-${index}`)?.scrollIntoView({ behavior: "auto", block: "center" });
  }
  return <section ref={root} id="capabilities" className="svc-capability-scroll"><div className="svc-capability-stage"><div className="svc-container">
    <header className="svc-section-top"><p className="svc-eyebrow">WHAT WE DO</p><h2>{service.name}.<br /><span>The work behind the outcome.</span></h2><p>{service.fit}</p></header>
    <div className="svc-capability-nav" role="group" aria-label="Explore capabilities"><div className="svc-capability-rail" aria-hidden="true"><i /></div>{service.capabilities.map(([title], index) => <button key={title} onClick={() => jump(index)} aria-pressed={active === index}><span>0{index + 1}</span><strong>{title}</strong></button>)}</div>
    <div className="svc-capability-panels">{service.capabilities.map(([title, text], index) => <article id={`capability-${index}`} className="svc-capability-panel" key={title} data-active={active === index}><span className="svc-capability-numeral" aria-hidden="true">0{index + 1}</span><div><p className="svc-eyebrow">{service.name}</p><h3>{title}</h3><p>{text}</p><span className="svc-capability-delivery">A defined scope. A reviewable delivery.</span></div></article>)}</div>
  </div></div></section>;
}
