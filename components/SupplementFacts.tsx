import { SUPPLEMENT_FACTS } from "@/lib/nutrition";

/** Label-style supplement facts panel, styled like the printed box on the bottle. */
export function SupplementFacts() {
  const f = SUPPLEMENT_FACTS;
  return (
    <div className="rounded-xl border-2 border-cobalt-950 bg-white p-5 text-cobalt-950">
      <p className="font-display text-3xl font-black uppercase leading-none">
        Supplement Facts
      </p>
      <div className="mt-3 border-b-8 border-cobalt-950 pb-2 text-sm">
        <p>Serving Size: {f.servingSize}</p>
        <p>Servings Per Container: {f.servingsPerContainer}</p>
      </div>
      <div className="flex justify-between border-b-4 border-cobalt-950 py-1 text-[11px] font-bold uppercase tracking-wide">
        <span>Amount Per Serving</span>
        <span>% Daily Value</span>
      </div>
      <ul>
        {f.rows.map((row) => (
          <li
            key={row.name}
            className="border-b border-cobalt-950/30 py-1.5 text-sm"
          >
            <div className="flex justify-between gap-4">
              <span>
                <span className="font-semibold">{row.name}</span> {row.amount}
              </span>
              <span className="font-semibold">{row.dv}</span>
            </div>
            {"sub" in row && row.sub ? (
              <p className="pl-3 text-xs text-cobalt-950/70">({row.sub})</p>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="pt-2 text-xs">{f.footnote}</p>
      <p className="mt-3 text-xs leading-relaxed">
        <span className="font-bold">Other Ingredients:</span>{" "}
        {f.otherIngredients}
      </p>
      <p className="mt-3 text-xs leading-relaxed">
        <span className="font-bold">Directions:</span> {f.directions}
      </p>
      <p className="mt-3 text-xs leading-relaxed text-cobalt-950/80">
        <span className="font-bold">Warning:</span> {f.warning}
      </p>
    </div>
  );
}
