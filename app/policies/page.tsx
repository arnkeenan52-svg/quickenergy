import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Store policies — QUICK",
};

const POLICIES = [
  {
    id: "refund",
    title: "Refund policy",
    body: "We stand behind every bottle with a 30-day money-back guarantee. If QUICK isn't for you, contact us within 30 days of delivery and we'll refund your first order in full — no need to ship anything back. For orders beyond the first, unopened bottles can be returned within 30 days for a full refund.",
  },
  {
    id: "shipping",
    title: "Shipping policy",
    body: "Orders ship within 2 business days. Standard shipping takes 3–5 business days; express takes 1–2. Shipping is free on 3-packs and larger bundles. You'll receive a tracking link by email as soon as your order leaves the warehouse.",
  },
  {
    id: "privacy",
    title: "Privacy policy",
    body: "We collect only what we need to fulfil your order: your name, shipping address, email, and payment details (processed by our payment provider — we never see or store card numbers). We don't sell your data. Marketing emails are opt-in and every one of them has an unsubscribe link.",
  },
  {
    id: "terms",
    title: "Terms of service",
    body: "By using this site and purchasing QUICK products you agree to use them as directed on the label. QUICK Energy Spray is a dietary supplement intended for adults 18+. It is not a medical product, and statements on this site have not been evaluated by the Food and Drug Administration. Prices and availability may change without notice.",
  },
];

export default function PoliciesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <h1 className="font-display text-4xl font-black uppercase italic tracking-tight text-cobalt-950">
            Store policies
          </h1>
          {POLICIES.map((policy) => (
            <section key={policy.id} id={policy.id} className="mt-12 scroll-mt-24">
              <h2 className="text-xl font-bold text-cobalt-950">
                {policy.title}
              </h2>
              <p className="mt-3 leading-relaxed text-gray-600">{policy.body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
