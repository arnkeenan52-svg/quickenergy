"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartContext";

const MARQUEE_ITEMS = [
  "energy + focus. fast acting. no crash.",
  "32 mg natural caffeine per spray",
  "feel it in ~5 minutes",
  "zero sugar · zero calories",
  "free shipping on 3-packs and up",
];

function MarqueeBar() {
  return (
    <div className="overflow-hidden bg-cobalt-950/40 text-mint-200">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1}
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={item}
                className="whitespace-nowrap px-6 py-2 font-mono text-[11px] tracking-wide lowercase"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * `fade` renders the bottle-cap gradient (mint fading down into cobalt) behind
 * the announcement bar + nav — used on the homepage where the hero below is
 * cobalt so the fade reads as one continuous surface, like the top of the can.
 */
export function SiteHeader({ fade = false }: { fade?: boolean }) {
  const { count, openCart } = useCart();

  return (
    <header
      className={
        fade
          ? "relative z-40"
          : "sticky top-0 z-40 bg-cobalt-700"
      }
      style={
        fade
          ? {
              background:
                "linear-gradient(180deg, #a5efcb 0%, #8fe5c4 18%, #55c1c4 44%, #2f63d9 76%, #1b2fd9 100%)",
            }
          : undefined
      }
    >
      <MarqueeBar />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" aria-label="QUICK home" className="text-[26px]">
          <Logo color={fade ? "#0c1660" : "#ffffff"} />
        </Link>
        <div
          className={`hidden items-center gap-8 text-sm font-medium sm:flex ${
            fade ? "text-cobalt-950" : "text-white"
          }`}
        >
          <Link href="/#how" className="transition-opacity hover:opacity-70">
            how it works
          </Link>
          <Link
            href="/#ingredients"
            className="transition-opacity hover:opacity-70"
          >
            ingredients
          </Link>
          <Link href="/#faq" className="transition-opacity hover:opacity-70">
            faq
          </Link>
          <Link href="/product" className="transition-opacity hover:opacity-70">
            shop
          </Link>
        </div>
        <button
          type="button"
          onClick={openCart}
          aria-label={`Open cart, ${count} items`}
          className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            fade
              ? "text-cobalt-950 hover:bg-cobalt-950/10"
              : "text-white hover:bg-white/10"
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 7h12l1.5 13.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7Z" />
            <path d="M8.5 9.5V6a3.5 3.5 0 1 1 7 0v3.5" />
          </svg>
          {count > 0 && (
            <span
              className={`absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[10px] font-bold ${
                fade
                  ? "bg-cobalt-950 text-mint-200"
                  : "bg-mint-300 text-cobalt-950"
              }`}
            >
              {count}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
