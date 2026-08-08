export type BundleId = "1-pack" | "3-pack" | "6-pack";

export interface Bundle {
  id: BundleId;
  label: string;
  bottles: number;
  price: number;
  compareAt: number | null;
  perBottle: number;
  badge: string | null;
}

export const PRODUCT = {
  name: "QUICK Energy Spray",
  flavor: "Cool Mint",
  tagline: "energy + focus. fast acting. no crash.",
  description:
    "Caffeine you spray, not sip. Each serving of two sprays delivers natural caffeine sublingually, so it absorbs through the tissue under your tongue and gets to work in minutes — no sugar, no calories, no 3pm crash.",
  spraysPerBottle: 12,
  servingsPerBottle: 6,
  volume: "0.1 fl oz (3 mL)",
  image: "/images/product-front.webp",
  gallery: [
    { src: "/images/product-front.webp", alt: "QUICK Energy Spray — Cool Mint, front" },
    { src: "/images/product-pump.webp", alt: "QUICK Energy Spray with the lid off, spraying a fine mist" },
    { src: "/images/product-angle.webp", alt: "QUICK Energy Spray on a reflective blue surface" },
    { src: "/images/bundle-six.webp", alt: "Six QUICK Energy Spray bottles arranged in two rows" },
    { src: "/images/flavor-mint.webp", alt: "QUICK Energy Spray bottle in ice and fresh mint" },
    { src: "/images/lifestyle-desk.webp", alt: "QUICK Energy Spray on a desk next to a laptop" },
  ],
} as const;

export const BUNDLES: Bundle[] = [
  {
    id: "1-pack",
    label: "Single",
    bottles: 1,
    price: 14.99,
    compareAt: null,
    perBottle: 14.99,
    badge: null,
  },
  {
    id: "3-pack",
    label: "3-Pack",
    bottles: 3,
    price: 38.99,
    compareAt: 44.97,
    perBottle: 13.0,
    badge: "Most popular",
  },
  {
    id: "6-pack",
    label: "6-Pack",
    bottles: 6,
    price: 68.99,
    compareAt: 89.94,
    perBottle: 11.5,
    badge: "Best value",
  },
];

export function formatMoney(n: number): string {
  return `$${n.toFixed(2)}`;
}
