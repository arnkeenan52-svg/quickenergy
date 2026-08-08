"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PRODUCT, BUNDLES, formatMoney } from "@/lib/product";

/** Fixed bottom bar that appears once the buy box scrolls out of view. */
export function StickyBuyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const buySection = document.getElementById("buy");
    if (!buySection) return;
    let buyInView = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) buyInView = entry.isIntersecting;
        setVisible(window.scrollY > 700 && !buyInView);
      },
      { threshold: 0.05 },
    );
    observer.observe(buySection);
    const onScroll = () =>
      setVisible(window.scrollY > 700 && !buyInView);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const from = BUNDLES[0];

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-cobalt-100 bg-white/90 backdrop-blur-xl transition-transform duration-300 [transition-timing-function:var(--ease-out-expo)] ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-cobalt-950">
            {PRODUCT.name} · {PRODUCT.flavor}
          </p>
          <p className="text-xs font-semibold text-gray-500">
            from {formatMoney(from.price)}
          </p>
        </div>
        <Link
          href="/#buy"
          className="shrink-0 rounded-full bg-cobalt-600 px-6 py-3 text-sm font-bold lowercase text-white transition-[background-color,transform] duration-150 ease-out hover:bg-cobalt-700 active:scale-[0.97]"
        >
          pick your pack
        </Link>
      </div>
    </div>
  );
}
