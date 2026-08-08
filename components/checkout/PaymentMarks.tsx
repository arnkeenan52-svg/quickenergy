/** Simplified card-brand marks rendered as small rounded tiles. */
export function CardBrandIcons() {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      <span className="flex h-6 w-9 items-center justify-center rounded-[3px] border border-black/10 bg-white">
        <span className="text-[9px] font-black italic tracking-tight text-[#1a1f71]">
          VISA
        </span>
      </span>
      <span className="flex h-6 w-9 items-center justify-center rounded-[3px] border border-black/10 bg-white">
        <svg width="22" height="14" viewBox="0 0 22 14">
          <circle cx="8" cy="7" r="6" fill="#eb001b" />
          <circle cx="14" cy="7" r="6" fill="#f79e1b" fillOpacity="0.9" />
        </svg>
      </span>
      <span className="flex h-6 w-9 items-center justify-center rounded-[3px] border border-black/10 bg-[#016fd0]">
        <span className="text-[8px] font-black tracking-tight text-white">
          AMEX
        </span>
      </span>
    </span>
  );
}
