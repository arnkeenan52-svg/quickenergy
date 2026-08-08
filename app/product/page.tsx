import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SupplementFacts } from "@/components/SupplementFacts";
import { Reveal } from "@/components/Reveal";
import { ProductGallery } from "@/components/ProductGallery";
import { BuyBox } from "@/components/BuyBox";
import { DOSE_GUIDE, FAQS } from "@/lib/nutrition";
import { PRODUCT } from "@/lib/product";

export const metadata: Metadata = {
  title: "QUICK Energy Spray — Cool Mint | 12 Sprays, 6 Servings",
  description:
    "Natural caffeine energy spray with L-theanine. 32 mg caffeine per spray, zero sugar, zero calories, fast acting. Cool Mint flavor.",
};

export default function ProductPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-gray-400">
            <a href="/" className="hover:text-gray-600">
              home
            </a>{" "}
            / energy spray
          </nav>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <ProductGallery />
            <div>
              <h1 className="font-display text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                {PRODUCT.name}
              </h1>
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                <span aria-hidden="true" className="tracking-tight text-cobalt-600">
                  ★★★★★
                </span>
                4.8 · 500+ verified reviews
              </div>
              <p className="mt-5 leading-relaxed text-gray-600">
                {PRODUCT.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {[
                  "32 mg caffeine / spray",
                  "b12 + biotin",
                  "l-theanine smooth",
                  "cool mint",
                ].map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full bg-cobalt-50 px-4 py-1.5 font-mono text-xs lowercase text-cobalt-800"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <BuyBox />
              </div>
              <div className="mt-6 rounded-xl bg-mint-50 p-4 text-sm text-cobalt-900">
                <span className="font-bold">30-day guarantee</span> — love your
                first bottle or your money back. No return shipping needed.
              </div>
            </div>
          </div>

          {/* Dose */}
          <section className="mt-24">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-500">
                — you control the dose
              </p>
              <h2 className="font-display mt-3 text-3xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-4xl">
                One spray or three — your call
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {DOSE_GUIDE.map((dose, i) => (
                <Reveal key={dose.sprays} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-cobalt-100 p-7">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-5xl font-black italic text-cobalt-600">
                        {dose.sprays}
                      </span>
                      <span className="font-mono text-sm text-gray-500">
                        spray{dose.sprays > 1 ? "s" : ""}
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-sm font-bold text-cobalt-950">
                      {dose.caffeine} caffeine
                    </p>
                    <p className="text-sm text-gray-500">≈ {dose.equals}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Facts */}
          <section className="mt-24 grid gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-500">
                  — straight off the label
                </p>
                <h2 className="font-display mb-8 mt-3 text-3xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-4xl">
                  Supplement facts
                </h2>
                <SupplementFacts />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt-500">
                  — questions
                </p>
                <h2 className="font-display mb-4 mt-3 text-3xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-4xl">
                  Good to know
                </h2>
                <div className="divide-y divide-cobalt-100">
                  {FAQS.slice(0, 4).map((faq) => (
                    <details key={faq.q} className="group py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-cobalt-950 [&::-webkit-details-marker]:hidden">
                        {faq.q}
                        <span
                          aria-hidden="true"
                          className="text-xl text-cobalt-400 transition-transform duration-200 group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-gray-600">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
