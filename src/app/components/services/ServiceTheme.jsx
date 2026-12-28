import Image from "next/image";
import "./service-theme.css";

// Cached pages can retain their styles. Match only the current route's header.
export default function ServiceTheme({ theme }) {
  if (!/^[a-z0-9-]+$/.test(theme.slug)) return null;
  return (
    <style>{`
      body:has(.wind-header[data-service-slug="${theme.slug}"]) {
        ${theme.family === "google" ? "--service-nav-light: linear-gradient(100deg, #4285f42b, #ea433511 35%, #fbbc0412 64%, #34a85324);" : ""}
        --service-nav-hue: ${theme.style["--hero-hue"]};
        --service-nav-accent: ${theme.style["--hero-highlight"]};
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
      <Image className={"service-mark-" + mark.id} src={mark.src} alt="" loading="eager" unoptimized width={38} height={38} />
    </>
  );
}
