"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { bundleFor, useCart } from "@/components/CartContext";
import { PRODUCT, formatMoney } from "@/lib/product";

export function CartDrawer() {
  const { lines, isOpen, closeCart, setQty, removeLine, subtotal } = useCart();
  const router = useRouter();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
      inert={!isOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-cobalt-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform [transition-timing-function:var(--ease-out-expo)] ${
          isOpen ? "translate-x-0 duration-300" : "translate-x-full duration-200"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold">Your cart</h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-gray-500">Your cart is empty.</p>
            <button
              type="button"
              onClick={closeCart}
              className="rounded-full bg-cobalt-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
            >
              Keep shopping
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-gray-100 overflow-y-auto px-6">
              {lines.map((line) => {
                const bundle = bundleFor(line.bundleId);
                return (
                  <li key={line.bundleId} className="flex gap-4 py-5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                      <Image
                        src={PRODUCT.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold">
                            {PRODUCT.name}
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">
                            {bundle.label} · {PRODUCT.flavor}
                          </p>
                        </div>
                        <p className="text-sm font-semibold">
                          {formatMoney(bundle.price * line.qty)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center rounded-full border border-gray-300">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => setQty(line.bundleId, line.qty - 1)}
                            className="flex h-8 w-8 items-center justify-center text-gray-600 hover:text-gray-900"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => setQty(line.bundleId, line.qty + 1)}
                            className="flex h-8 w-8 items-center justify-center text-gray-600 hover:text-gray-900"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.bundleId)}
                          className="text-xs text-gray-600 underline underline-offset-2 hover:text-gray-900"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-gray-200 px-6 py-5">
              {!lines.some((l) => l.bundleId !== "1-pack") && (
                <p className="mb-3 rounded-lg bg-mint-100 px-3 py-2 text-xs text-cobalt-900">
                  Tip: 3-packs and up ship free.
                </p>
              )}
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatMoney(subtotal)}</span>
              </div>
              <p className="mb-4 text-xs text-gray-400">
                Shipping and taxes calculated at checkout.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  router.push("/checkout");
                }}
                className="w-full rounded-full bg-cobalt-600 py-4 text-sm font-bold text-white transition-colors hover:bg-cobalt-700"
              >
                Checkout · {formatMoney(subtotal)}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
