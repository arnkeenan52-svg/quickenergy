import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { BuyBox } from "@/components/BuyBox";
import { SupplementFacts } from "@/components/SupplementFacts";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/Stars";
import { StickyBuyBar } from "@/components/StickyBuyBar";
import { DOSE_GUIDE, FAQS, INGREDIENTS } from "@/lib/nutrition";

const STATS = [
  { value: "32 mg", label: "caffeine per spray" },
  { value: "~5 min", label: "to feel the lift" },
  { value: "0 g", label: "sugar" },
  { value: "0", label: "calories" },
];

const MOMENTS = [
  {
    title: "pre-workout",
    text: "Two sprays in the locker room beat a shaker bottle every time.",
    image: "/images/product-angle.webp",
    alt: "QUICK Energy Spray bottle on a reflective blue surface",
  },
  {
    title: "deadline mode",
    text: "Keep one next to the keyboard for the final push.",
    image: "/images/lifestyle-desk.webp",
    alt: "QUICK Energy Spray on a desk next to a laptop",
  },
  {
    title: "the 2pm slump",
    text: "Skip the queue and the sugar. Back in it by 2:05.",
    image: "/images/bundle-six.webp",
    alt: "Six QUICK Energy Spray bottles arranged in two rows",
  },
  {
    title: "on the move",
    text: "3 mL of backup energy that lives in any pocket.",
    image: "/images/flavor-mint.webp",
    alt: "QUICK Energy Spray bottle in ice and fresh mint",
  },
];

const COMPARISON: [string, string][] = [
  ["Waits 30–45 min to kick in", "Starts working in minutes"],
  ["A full can, whether you need it or not", "One spray at a time — you set the dose"],
  ["Sugar spike, then the crash", "Zero sugar, zero calories, no cliff"],
  ["Cold, heavy, needs a fridge", "3 mL bottle that lives in your pocket"],
  ["Jitters on an empty stomach", "L-theanine keeps the energy smooth"],
];

const REVIEWS = [
  {
    name: "Mikkel R.",
    text: "Two sprays before my morning meetings and I'm locked in by the time the first one starts. No 3pm wall anymore.",
  },
  {
    name: "Sofia L.",
    text: "I quit energy drinks for this. The mint is actually nice — like a breath spray that happens to wake you up.",
  },
  {
    name: "Jonas K.",
    text: "Keep one in my gym bag and one in my desk. Fastest pre-workout ritual I've ever had.",
  },
  {
    name: "Emma T.",
    text: "I was skeptical it would do anything. Ten minutes after the first two sprays I got it. Smooth, no jitters at all.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2 text-xs font-semibold lowercase tracking-wide ${
        light ? "text-mint-300" : "text-cobalt-600"
      }`}
    >
      <span className={`h-px w-4 ${light ? "bg-mint-300" : "bg-cobalt-600"}`} />
      {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Bottle-cap fade into the blue hero */}
      <div className="cap-fade">
        <SiteHeader fade />
        <section className="relative">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:pb-24 lg:pt-8">
            <div className="relative order-2 -mx-5 sm:mx-0 lg:order-1">
              <Image
                src="/images/hero-cutout.webp"
                alt="QUICK Energy Spray bottle in a cloud of cool mist"
                width={1200}
                height={677}
                priority
                className="hero-product w-full"
              />
            </div>
            <div className="relative z-10 order-1 lg:order-2 lg:mt-20 lg:pl-8">
              <p className="flex items-center gap-2 text-xs font-semibold lowercase tracking-wide text-cobalt-950/80">
                <span className="h-px w-4 bg-cobalt-950/60" />
                energy spray · 32 mg caffeine per spray
              </p>
              <h1 className="font-display mt-4 text-5xl font-semibold lowercase leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl">
                fast energy,
                <br />
                <span className="italic text-mint-200">zero crash.</span>
              </h1>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["+ energy", "+ focus", "+ cool mint"].map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-white/40 px-3.5 py-1 text-xs font-medium lowercase text-white"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Link
                  href="/#buy"
                  className="inline-block rounded-full bg-white px-10 py-4 text-sm font-bold lowercase tracking-wide text-cobalt-700 transition-transform duration-200 hover:scale-[1.03]"
                >
                  shop quick
                </Link>
              </div>
              <p className="mt-4 text-xs text-white/80">
                free shipping on 3-packs and up · 30-day money-back guarantee
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm text-white/90">
                <Stars rating={4.8} className="text-mint-200" />
                4.8 · 500+ happy sprayers
              </div>
            </div>
          </div>
        </section>
      </div>

      <main>
        {/* Stat bar */}
        <section className="border-b border-cobalt-100 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-9 sm:grid-cols-4 sm:px-8">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 60}>
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-cobalt-600">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs lowercase text-gray-500">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Explainer */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>what is quick</Eyebrow>
              <h2 className="font-display mt-3 max-w-xl text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                a coffee&apos;s worth of focus, in your pocket.
              </h2>
            </Reveal>
            <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <Reveal>
                <Image
                  src="/images/product-pump.webp"
                  alt="QUICK Energy Spray with the lid off, spraying a fine mist"
                  width={900}
                  height={1200}
                  className="mx-auto w-full max-w-xs rounded-2xl"
                />
              </Reveal>
              <Reveal delay={100}>
                <div>
                  <p className="text-lg font-semibold text-cobalt-600">
                    It sits in your pocket and works like a coffee.
                  </p>
                  <p className="mt-4 max-w-lg leading-relaxed text-gray-600">
                    QUICK is a sublingual energy spray: pop the lid, spray
                    under your tongue, and natural caffeine absorbs through
                    the tissue in your mouth instead of the slow route through
                    your stomach. Two sprays deliver 64 mg of caffeine —
                    about two-thirds of a coffee — paired with L-theanine for
                    the smoothest version of alert you&apos;ve felt.
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {["fast acting", "you set the dose", "no crash", "0 sugar", "0 calories"].map(
                      (chip) => (
                        <li
                          key={chip}
                          className="rounded-full bg-cobalt-50 px-3.5 py-1.5 text-xs font-medium lowercase text-cobalt-800"
                        >
                          {chip}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Moments */}
        <section className="border-y border-cobalt-100 bg-cobalt-50/50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>when you spray</Eyebrow>
              <h2 className="font-display mt-3 text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                made for the moments that need you sharp.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MOMENTS.map((moment, i) => (
                <Reveal key={moment.title} delay={i * 60}>
                  <div className="group h-full overflow-hidden rounded-2xl border border-cobalt-100 bg-white">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={moment.image}
                        alt={moment.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-out-quart)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold lowercase text-cobalt-950">
                        {moment.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        {moment.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How it works + dose */}
        <section id="how" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>how it works</Eyebrow>
              <h2 className="font-display mt-3 text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                spray. wait. go.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "spray",
                  text: "Pop the lid, 1–3 sprays under your tongue. Cool Mint hits first.",
                },
                {
                  step: "2",
                  title: "wait",
                  text: "Give it 5–15 minutes. Sublingual absorption skips the stomach.",
                },
                {
                  step: "3",
                  title: "go",
                  text: "Smooth focus for hours. Wait 20 minutes between rounds, max 12 sprays a day.",
                },
              ].map((item, i) => (
                <Reveal key={item.step} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-cobalt-100 p-7">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt-600 text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <h3 className="font-display mt-4 text-xl font-semibold lowercase text-cobalt-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={150}>
              <div className="mt-5 grid gap-5 rounded-2xl bg-cobalt-600 p-7 text-white sm:grid-cols-3 sm:p-9">
                {DOSE_GUIDE.map((dose) => (
                  <div key={dose.sprays}>
                    <p className="font-display text-3xl font-bold">
                      {dose.sprays}{" "}
                      <span className="text-base font-medium text-cobalt-200">
                        spray{dose.sprays > 1 ? "s" : ""}
                      </span>
                    </p>
                    <p className="mt-1 text-sm font-semibold text-mint-200">
                      {dose.caffeine} caffeine
                    </p>
                    <p className="text-sm text-cobalt-100">≈ {dose.equals}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-y border-cobalt-100 bg-cobalt-50/50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>real people, real energy</Eyebrow>
              <h2 className="font-display mt-3 text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                the reviews are in.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-cobalt-100 bg-white px-6 py-4">
                <span className="font-display text-2xl font-bold text-cobalt-950">
                  4.8
                </span>
                <Stars rating={4.8} className="text-cobalt-600" />
                <span className="text-sm text-gray-500">
                  500+ verified customers
                </span>
              </div>
            </Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {REVIEWS.map((review, i) => (
                <Reveal key={review.name} delay={i * 60}>
                  <figure className="h-full rounded-2xl border border-cobalt-100 bg-white p-6">
                    <p aria-hidden="true" className="text-sm tracking-tight text-cobalt-600">
                      ★★★★★
                    </p>
                    <blockquote className="mt-2 text-sm leading-relaxed text-cobalt-950">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="mt-3 text-xs font-semibold text-gray-500">
                      {review.name} · early customer
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* What's inside */}
        <section id="ingredients" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>read the label</Eyebrow>
              <h2 className="font-display mt-3 text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                what&apos;s actually in there.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              <Reveal>
                <SupplementFacts />
              </Reveal>
              <Reveal delay={100}>
                <div className="space-y-3">
                  {INGREDIENTS.map((ing) => (
                    <div
                      key={ing.name}
                      className="rounded-xl border border-cobalt-100 p-5"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-semibold text-cobalt-950">
                          {ing.name}
                        </h3>
                        <span className="shrink-0 text-xs font-semibold text-cobalt-500">
                          {ing.amount}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        {ing.role}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="bg-cobalt-600 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <div className="text-center">
                <h2 className="font-display text-4xl font-semibold lowercase tracking-[-0.03em] sm:text-5xl">
                  built to retire the energy drink.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10 overflow-hidden rounded-2xl bg-white/10 backdrop-blur">
                <div className="grid grid-cols-2 border-b border-white/15 text-sm font-bold">
                  <p className="px-5 py-3.5 text-cobalt-200">energy drinks</p>
                  <p className="border-l border-white/15 px-5 py-3.5 text-mint-200">
                    quick
                  </p>
                </div>
                {COMPARISON.map(([them, us]) => (
                  <div
                    key={us}
                    className="grid grid-cols-2 border-b border-white/10 text-sm last:border-b-0"
                  >
                    <p className="px-5 py-3.5 text-cobalt-100">{them}</p>
                    <p className="border-l border-white/15 px-5 py-3.5 font-medium">
                      {us}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Buy */}
        <section id="buy" className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <Image
                src="/images/bundle-six.webp"
                alt="Six QUICK Energy Spray bottles arranged in two rows"
                width={1024}
                height={1024}
                className="mx-auto w-full max-w-md rounded-2xl"
              />
            </Reveal>
            <Reveal delay={100}>
              <div>
                <Eyebrow>grab yours</Eyebrow>
                <h2 className="font-display mt-3 text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                  pick your pack.
                </h2>
                <p className="mb-8 mt-3 text-gray-600">
                  Every bottle: 12 sprays, 6 servings, Cool Mint.
                </p>
                <BuyBox />
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-cobalt-100 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow>questions</Eyebrow>
              <h2 className="font-display mt-3 text-4xl font-semibold lowercase tracking-[-0.03em] text-cobalt-950 sm:text-5xl">
                before you ask.
              </h2>
            </Reveal>
            <div className="mt-10 divide-y divide-cobalt-100">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-cobalt-950 [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span
                      aria-hidden="true"
                      className="text-xl text-cobalt-400 transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-gray-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-cobalt-600 py-20 text-center text-white sm:py-24">
          <div className="mx-auto max-w-2xl px-5 sm:px-8">
            <Reveal>
              <h2 className="font-display text-4xl font-semibold lowercase tracking-[-0.03em] sm:text-5xl">
                energy that keeps up with you.
              </h2>
              <Link
                href="/#buy"
                className="mt-8 inline-block rounded-full bg-white px-10 py-4 text-sm font-bold lowercase tracking-wide text-cobalt-700 transition-transform duration-200 hover:scale-[1.03]"
              >
                shop quick
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
      <StickyBuyBar />
    </>
  );
}
