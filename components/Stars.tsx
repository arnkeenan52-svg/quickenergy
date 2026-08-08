/** Star rating rendered at fractional width (e.g. 4.8 of 5). */
export function Stars({
  rating = 4.8,
  className = "",
}: {
  rating?: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span
      className={`relative inline-block leading-none tracking-tight ${className}`}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      <span aria-hidden="true" className="opacity-30">
        ★★★★★
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden whitespace-nowrap"
        style={{ width: `${pct}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
}
