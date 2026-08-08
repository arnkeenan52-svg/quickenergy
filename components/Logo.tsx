export function Logo({
  className = "",
  color = "#ffffff",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span className={`inline-flex flex-col items-center leading-none select-none ${className}`}>
      <span
        className="font-black italic tracking-tight uppercase [font-family:var(--font-logo)]"
        style={{ color, fontSize: "1em", lineHeight: 1 }}
      >
        Quick
      </span>
      <svg
        viewBox="0 0 120 14"
        fill="none"
        aria-hidden="true"
        style={{ width: "3.6em", marginTop: "0.08em" }}
      >
        <path
          d="M64 0 L46 8 H58 L40 14 L104 4 H70 L88 0 Z"
          fill={color}
        />
      </svg>
    </span>
  );
}
