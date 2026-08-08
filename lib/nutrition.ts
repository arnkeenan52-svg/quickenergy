export const SUPPLEMENT_FACTS = {
  servingSize: "2 Sprays",
  servingsPerContainer: 6,
  rows: [
    {
      name: "Vitamin B12 (as methylcobalamin)",
      amount: "24 mcg",
      dv: "1,000%",
    },
    { name: "Biotin (Vitamin B7)", amount: "30 mcg", dv: "100%" },
    { name: "Natural Caffeine", amount: "64 mg", dv: "**" },
    {
      name: "QUICK Focus Blend",
      amount: "88 mg",
      dv: "**",
      sub: "N-Acetyl-L-Tyrosine, L-Theanine",
    },
  ],
  footnote: "** Daily Value not established.",
  otherIngredients:
    "Water, Natural Mint Flavor, Less than 3%: Sucralose, Monk Fruit Extract, Potassium Sorbate (for freshness).",
  directions:
    "Spray 1–3 times on the tongue, then wait at least 20 minutes before your next round. Do not exceed 12 sprays per day.",
  warning:
    "High caffeine content. Not recommended for anyone under 18 or pregnant/nursing women. Do not take more than 1 bottle (12 sprays) per day. Do not combine with alcohol or other caffeine products. Consult a doctor if you have pre-existing medical conditions.",
  disclaimer:
    "*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.",
} as const;

export const INGREDIENTS = [
  {
    name: "Natural Caffeine",
    amount: "64 mg / serving",
    role: "Clean, steady energy from green coffee beans — 32 mg per spray so you control the dose.",
  },
  {
    name: "L-Theanine",
    amount: "Focus Blend",
    role: "The calm half of the duo. Smooths caffeine's edge so you get focus without jitters.",
  },
  {
    name: "N-Acetyl-L-Tyrosine",
    amount: "Focus Blend",
    role: "An amino acid that supports mental performance when you're under pressure.*",
  },
  {
    name: "Vitamin B12",
    amount: "24 mcg / serving",
    role: "1,000% DV of methylcobalamin to support your body's own energy production.*",
  },
  {
    name: "Biotin",
    amount: "30 mcg / serving",
    role: "100% DV of vitamin B7, part of the B-vitamin crew behind daily energy.",
  },
] as const;

export const DOSE_GUIDE = [
  { sprays: 1, caffeine: "32 mg", equals: "about ⅓ cup of coffee", label: "A light lift" },
  { sprays: 2, caffeine: "64 mg", equals: "about ⅔ cup of coffee", label: "The standard serving" },
  { sprays: 3, caffeine: "96 mg", equals: "about 1 full coffee", label: "Big-day energy" },
] as const;

export const FAQS = [
  {
    q: "Why a spray instead of an energy drink?",
    a: "Sprays absorb through the tissue in your mouth, so caffeine starts working in minutes instead of the 30–45 minutes a drink takes through your stomach. You also control the dose one spray at a time — no committing to a whole can, no sugar, no calories.",
  },
  {
    q: "How fast will I feel it?",
    a: "Most people feel the first lift within about 5 minutes, with the full effect settling in over 10–15 minutes. That's why we say: spray, wait 20 minutes, then decide if you want more.",
  },
  {
    q: "What does it taste like?",
    a: "Cool Mint — a clean, cold mint that doubles as a breath refresher. No bitterness, no medicine taste, and it disappears in seconds.",
  },
  {
    q: "Will I get jitters or a crash?",
    a: "QUICK pairs caffeine with L-theanine, the amino acid known for promoting calm focus. Combined with small, controlled doses, that means smooth energy on the way up and no cliff on the way down.",
  },
  {
    q: "How many sprays can I take per day?",
    a: "Keep it to a maximum of 12 sprays (one bottle) per day, with at least 20 minutes between rounds. One bottle holds 6 full servings — most people use 2–4 sprays a day.",
  },
  {
    q: "Is it safe to use every day?",
    a: "QUICK is zero sugar, zero calories, and made in an FDA-registered facility with third-party tested batches. As with any caffeine product: not for under-18s or pregnant/nursing women, and talk to your doctor if you have a medical condition.",
  },
] as const;
