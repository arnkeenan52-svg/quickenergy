"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";

interface LastOrder {
  orderNumber: string;
  email: string;
  total: number;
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

  return (
    <div className="min-h-screen bg-white text-[#333]">
      <header className="border-b border-[#e6e6e6]">
        <div className="mx-auto flex max-w-5xl items-center px-5 py-4 lg:px-8">
          <Link href="/" aria-label="Back to QUICK" className="text-[24px]">
            <Logo color="#1b2fd9" />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-5 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#108043]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#108043" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12.5 9.5 18 20 6" />
          </svg>
        </div>
        <p className="mt-5 text-sm text-[#707070]">
          {order ? `Order ${order.orderNumber}` : "Order confirmed"}
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[#1a1a1a]">
          Thank you — your energy is on the way
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#707070]">
          This is a demo checkout, so no payment was taken and nothing will
          ship{order?.email ? ` to ${order.email}` : ""}. On the live store,
          this page shows the order number, a receipt, and tracking as soon as
          the label prints.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-cobalt-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700"
        >
          Continue shopping
        </Link>
      </main>
    </div>
  );
}
