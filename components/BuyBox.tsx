"use client";

import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { BUNDLES, PRODUCT, formatMoney, type BundleId } from "@/lib/product";

export function BuyBox({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<BundleId>("3-pack");
  const { addLine } = useCart();
  const bundle = BUNDLES.find((b) => b.id === selected) ?? BUNDLES[0];

  return (
    <div>
      <fieldset className="space-y-3">
        <legend className="sr-only">Choose a bundle</legend>
        {BUNDLES.map((b) => {
          const isSelected = b.id === selected;
          return (
            <label
              key={b.id}
              className={`relative block w-full cursor-pointer rounded-xl border-2 p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ${
                isSelected
                  ? "border-cobalt-600 bg-cobalt-50 shadow-[0_4px_20px_-8px_rgba(27,47,217,0.4)]"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              {b.badge && (
                <span className="absolute -top-2.5 left-4 rounded-full bg-cobalt-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {b.badge}
                </span>
              )}
              <span className="flex items-center gap-3">
                <input
                  type="radio"
                  name="bundle"
                  value={b.id}
                  checked={isSelected}
                  onChange={() => setSelected(b.id)}
                  className="h-5 w-5 shrink-0 accent-cobalt-600"
                />
                <span className="flex flex-1 items-center justify-between gap-2">
                  <span>
                    <span className="block text-sm font-bold">
                      {b.label}
                      <span className="ml-1.5 font-normal text-gray-500">
                        · {b.bottles * PRODUCT.spraysPerBottle} sprays
                      </span>
                    </span>
                    <span className="block text-xs text-gray-500">
                      {formatMoney(b.perBottle)} per bottle
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block text-sm font-bold">
                      {formatMoney(b.price)}
                    </span>
                    {b.compareAt && (
                      <span className="block text-xs text-gray-400 line-through">
                        {formatMoney(b.compareAt)}
                      </span>
                    )}
                  </span>
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      <button
        type="button"
        onClick={() => addLine(selected)}
        className="mt-5 w-full rounded-full bg-cobalt-600 py-4 text-sm font-bold uppercase tracking-wide text-white transition-[background-color,transform] duration-150 ease-out hover:bg-cobalt-700 active:scale-[0.97]"
      >
        Add to cart · {formatMoney(bundle.price)}
      </button>

      {!compact && (
        <ul className="mt-4 space-y-1.5 text-xs text-gray-500">
          {[
            "Free shipping on 3-packs and up",
            "30-day money-back guarantee",
            "Ships within 2 business days",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-mint-600"
              >
                <path d="M2 6.5 4.5 9 10 3" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
