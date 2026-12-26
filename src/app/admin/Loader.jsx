import "./loader.css";

export default function Loader({
  label = "Preparing your dashboard…",
  compact = false,
}) {
  return (
    <div
      role="status"
      className={compact ? "studio-loading mini" : "studio-loading"}
    >
      <svg viewBox="0 0 100 82" aria-hidden="true">
        <ellipse
          className="fox-shadow"
          cx="50"
          cy="74"
          rx="23"
          ry="3"
          fill="#ddd9f4"
        />
        <g className="fox">
          <path
            fill="#242037"
            d="M23 38Q17 17 22 7L43 20Q50 18 57 20L78 7Q83 17 77 38L83 51Q69 66 50 68Q31 66 17 51Z"
          />
          <path fill="#b6a1ff" d="M25 15L36 23L26 31ZM75 15L64 23L74 31Z" />
          <path fill="white" d="M21 50Q34 37 50 54Q66 37 79 50Q50 79 21 50" />
          <g className="fox-eyes" fill="white">
            <circle cx="37" cy="38" r="3" />
            <circle cx="63" cy="38" r="3" />
          </g>
          <path fill="#242037" d="M45 52Q50 50 55 52Q50 62 45 52" />
        </g>
      </svg>
      <span>{label}</span>
    </div>
  );
}
