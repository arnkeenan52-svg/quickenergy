import { SUPPLEMENT_FACTS } from "@/lib/nutrition";

/** Supplement facts panel styled as a blue label card. */
export function SupplementFacts() {
  const f = SUPPLEMENT_FACTS;
  return (
    <div className="rounded-2xl bg-cobalt-600 p-6 text-white sm:p-7">
      <p className="font-display text-2xl font-bold lowercase tracking-[-0.02em]">
        supplement facts
      </p>
      <div className="mt-3 border-b-4 border-white/80 pb-2 text-sm text-cobalt-100">
        <p>Serving Size: {f.servingSize}</p>
        <p>Servings Per Container: {f.servingsPerContainer}</p>
      </div>
      <div className="flex justify-between border-b-2 border-white/60 py-1.5 text-[11px] font-bold uppercase tracking-wide text-cobalt-100">
        <span>Amount Per Serving</span>
        <span>% Daily Value</span>
      </div>
      <ul>
        {f.rows.map((row) => (
          <li key={row.name} className="border-b border-white/20 py-2 text-sm">
            <div className="flex justify-between gap-4">
              <span>
                <span className="font-semibold">{row.name}</span>{" "}
                <span className="text-cobalt-100">{row.amount}</span>
              </span>
              <span className="font-semibold text-mint-200">{row.dv}</span>
            </div>
            {"sub" in row && row.sub ? (
              <p className="pl-3 text-xs text-cobalt-200">({row.sub})</p>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="pt-2 text-xs text-cobalt-200">{f.footnote}</p>
      <p className="mt-3 text-xs leading-relaxed text-cobalt-100">
        <span className="font-bold text-white">Other Ingredients:</span>{" "}
        {f.otherIngredients}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-cobalt-100">
        <span className="font-bold text-white">Directions:</span> {f.directions}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-cobalt-200">
        <span className="font-bold text-white">Warning:</span> {f.warning}
      </p>
    </div>
  );
}
