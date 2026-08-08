"use client";

import Image from "next/image";
import { useState } from "react";
import { bundleFor, useCart } from "@/components/CartContext";
import { PRODUCT, formatMoney } from "@/lib/product";

const DISCOUNT_CODE = "QUICK10";

export function OrderSummary({
  shippingPrice,
  freeShipping,
  discount,
  onDiscount,
}: {
  shippingPrice: number;
  freeShipping: boolean;
  discount: number;
  onDiscount: (amount: number) => void;
}) {
  const { lines, subtotal } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const total = Math.max(0, subtotal - discount) + shippingPrice;

  const applyCode = () => {
    if (code.trim().toUpperCase() === DISCOUNT_CODE) {
      onDiscount(Math.round(subtotal * 10) / 100);
      setApplied(true);
      setError(null);
    } else {
      setError("Enter a valid discount code");
      onDiscount(0);
      setApplied(false);
    }
  };

  return (
    <div>
      <ul className="space-y-4">
        {lines.map((line) => {
          const bundle = bundleFor(line.bundleId);
          return (
            <li key={line.bundleId} className="flex items-center gap-3.5">
              <div className="relative h-16 w-16 shrink-0 rounded-lg border border-[#dedede] bg-white">
                <Image
                  src={PRODUCT.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="rounded-lg object-cover"
                />
                <span className="absolute -right-2 -top-2 flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#666] px-1.5 text-[11px] font-semibold text-white">
                  {line.qty}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[#1a1a1a]">
                  {PRODUCT.name}
                </p>
                <p className="text-xs text-[#707070]">
                  {bundle.label} / {PRODUCT.flavor}
                </p>
              </div>
              <p className="text-sm font-medium text-[#1a1a1a]">
                {formatMoney(bundle.price * line.qty)}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex gap-2.5">
        <div className="flex-1">
          <input
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(null);
            }}
            placeholder="Discount code"
            aria-label="Discount code"
            className={`h-12 w-full rounded-md border bg-white px-3 text-sm outline-none transition-shadow focus:border-cobalt-600 focus:shadow-[0_0_0_1px_#1b2fd9] ${
              error ? "border-[#dd1d1d]" : "border-[#d9d9d9]"
            }`}
          />
          {error && <p className="mt-1 text-xs text-[#dd1d1d]">{error}</p>}
        </div>
        <button
          type="button"
          onClick={applyCode}
          disabled={!code.trim()}
          className="h-12 rounded-md border border-[#d9d9d9] bg-[#f0f0f0] px-4 text-sm font-medium text-[#333] transition-colors enabled:hover:bg-[#e6e6e6] disabled:cursor-not-allowed disabled:text-[#999]"
        >
          Apply
        </button>
      </div>
      {applied && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#108043]">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6.5 4.5 9 10 3" />
          </svg>
          {DISCOUNT_CODE} applied — 10% off
        </p>
      )}

      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-[#707070]">Subtotal</dt>
          <dd className="font-medium text-[#1a1a1a]">
            {formatMoney(subtotal)}
          </dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between">
            <dt className="text-[#707070]">Discount ({DISCOUNT_CODE})</dt>
            <dd className="font-medium text-[#108043]">
              −{formatMoney(discount)}
            </dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-[#707070]">Shipping</dt>
          <dd className="font-medium text-[#1a1a1a]">
            {freeShipping && shippingPrice === 0
              ? "FREE"
              : formatMoney(shippingPrice)}
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex items-baseline justify-between border-t border-[#dedede] pt-4">
        <p className="text-base font-semibold text-[#1a1a1a]">Total</p>
        <p>
          <span className="mr-2 text-xs text-[#707070]">USD</span>
          <span className="text-xl font-semibold text-[#1a1a1a]">
            {formatMoney(total)}
          </span>
        </p>
      </div>
      <p className="mt-1 text-xs text-[#707070]">Including taxes where applicable</p>
    </div>
  );
}
