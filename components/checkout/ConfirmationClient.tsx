"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { PRODUCT, BUNDLES, formatMoney, type BundleId } from "@/lib/product";

interface LastOrder {
  orderNumber: string;
  email: string;
  firstName?: string;
  total: number;
  subtotal?: number;
  discount?: number;
  shippingPrice?: number;
  lines?: { bundleId: BundleId; qty: number }[];
}

export function ConfirmationClient() {
  const [order, setOrder] = useState<LastOrder | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("quick-last-order");
      if (raw) setOrder(JSON.parse(raw) as LastOrder);
    } catch {
      /* fall back to generic confirmation */
    }
  }, []);

  const lines = order?.lines ?? [];

  return (
    <div className="min-h-screen bg-white text-[14px] text-[#333] lg:bg-[linear-gradient(90deg,#ffffff_50%,#fafafa_50%)]">
      <header className="border-b border-[#e6e6e6] bg-white lg:bg-transparent">
        <div className="mx-auto flex max-w-5xl items-center px-5 py-4 lg:px-8">
          <Link href="/" aria-label="Back to QUICK" className="text-[24px]">
            <Logo color="#1b2fd9" />
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl lg:min-h-[calc(100vh-73px)] lg:grid-cols-[57%_43%]">
        <main className="bg-white px-5 py-10 lg:border-r lg:border-[#e6e6e6] lg:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#108043]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#108043" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12.5 9.5 18 20 6" />
              </svg>
            </span>
            <div>
              <p className="text-sm text-[#707070]">
                {order ? `Confirmation #${order.orderNumber}` : "Order confirmed"}
              </p>
              <h1 className="text-2xl font-semibold text-[#1a1a1a]">
                Thank you{order?.firstName ? `, ${order.firstName}` : ""}!
              </h1>
            </div>
          </div>

          <div className="mt-6 rounded-md border border-[#d9d9d9] p-5">
            <h2 className="text-base font-semibold text-[#1a1a1a]">
              Your order is confirmed
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#707070]">
              This is a demo checkout, so no payment was taken and nothing
              will ship{order?.email ? ` to ${order.email}` : ""}. On the live
              store, you&apos;d get a confirmation email with your receipt and
              a tracking link as soon as the label prints.
            </p>
          </div>

          <div className="mt-4 rounded-md border border-[#d9d9d9] p-5">
            <h2 className="text-base font-semibold text-[#1a1a1a]">
              Order updates
            </h2>
            <p className="mt-1.5 text-sm text-[#707070]">
              You&apos;ll get shipping and delivery updates by email.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#707070]">
              Need help?{" "}
              <span className="text-cobalt-600 underline">Contact us</span>
            </p>
            <Link
              href="/"
              className="rounded-md bg-cobalt-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
            >
              Continue shopping
            </Link>
          </div>
        </main>

        <aside className="hidden bg-[#fafafa] px-8 py-10 lg:block">
          {lines.length > 0 && (
            <div className="sticky top-10">
              <ul className="space-y-4">
                {lines.map((line) => {
                  const bundle =
                    BUNDLES.find((b) => b.id === line.bundleId) ?? BUNDLES[0];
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
              <dl className="mt-5 space-y-2 border-t border-[#dedede] pt-4 text-sm">
                {order?.subtotal !== undefined && (
                  <div className="flex justify-between">
                    <dt className="text-[#707070]">Subtotal</dt>
                    <dd className="font-medium text-[#1a1a1a]">
                      {formatMoney(order.subtotal)}
                    </dd>
                  </div>
                )}
                {order?.discount ? (
                  <div className="flex justify-between">
                    <dt className="text-[#707070]">Discount</dt>
                    <dd className="font-medium text-[#108043]">
                      −{formatMoney(order.discount)}
                    </dd>
                  </div>
                ) : null}
                {order?.shippingPrice !== undefined && (
                  <div className="flex justify-between">
                    <dt className="text-[#707070]">Shipping</dt>
                    <dd className="font-medium text-[#1a1a1a]">
                      {order.shippingPrice === 0
                        ? "Free"
                        : formatMoney(order.shippingPrice)}
                    </dd>
                  </div>
                )}
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-[#dedede] pt-4">
                <p className="text-base font-semibold text-[#1a1a1a]">Total</p>
                <p>
                  <span className="mr-2 text-xs text-[#707070]">USD</span>
                  <span className="text-xl font-semibold text-[#1a1a1a]">
                    {order ? formatMoney(order.total) : "—"}
                  </span>
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
