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
    title: "Pre-workout",
    text: "Two sprays in the locker room beat a shaker bottle every time.",
    image: "/images/lifestyle-gym.webp",
    alt: "Athlete using QUICK Energy Spray at the gym",
  },
  {
    title: "Deadline mode",
    text: "Keep one next to the keyboard for the final push.",
    image: "/images/lifestyle-desk.webp",
    alt: "QUICK Energy Spray on a desk next to a laptop",
  },
  {
    title: "The 2pm slump",
    text: "Skip the queue and the sugar. Back in it by 2:05.",
    image: "/images/product-angle.webp",
    alt: "QUICK Energy Spray bottle on a reflective blue surface",
  },
  {
    title: "On the move",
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
    text: "Keep one in my gym bag and one in my desk. Fastest pre-workout ritual I've ever had: spray, fill my bottle, lift.",
  },
  {
    name: "Emma T.",
    text: "I was skeptical it would do anything. Ten minutes after the first two sprays I got it. Smooth, no jitters at all.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Continuous bottle-cap fade: header + hero share one airbrushed gradient */}
      <div className="cap-fade">
        <SiteHeader fade />
        <section className="relative">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1fr_1fr] lg:pb-28 lg:pt-14">
            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-950/80">
                energy spray · 32 mg caffeine per spray
              </p>
              <h1 className="font-display mt-4 text-5xl font-black uppercase italic leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Fast energy.
                <br />
                <span className="text-mint-200">Zero crash.</span>
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
                Two sprays of natural caffeine + L-theanine, absorbed in
                minutes. Clean focus with no sugar, no calories, and no cliff
                on the way down.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#buy"
                  className="rounded-full bg-white px-8 py-4 text-sm font-bold lowercase tracking-wide text-cobalt-700 transition-transform duration-200 hover:scale-[1.03]"
                >
                  shop quick
                </Link>
                <Link
                  href="/product"
                  className="rounded-full border border-white/50 px-8 py-4 text-sm font-bold lowercase tracking-wide text-white transition-colors hover:bg-white/10"
                >
                  the product
                </Link>
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm text-white/90">
                <Stars rating={4.8} className="text-mint-200" />
                4.8 · 500+ happy sprayers
              </div>
            </div>
            <div className="relative -mx-5 sm:mx-0 lg:mt-24">
              <Image
                src="/images/hero-single.webp"
                alt="QUICK Energy Spray bottle in a cloud of cool mist on a blue background"
                width={1360}
                height={768}
                priority
                className="w-full object-cover [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,black_45%,transparent_92%)]"
              />
            </div>
          </div>
        </section>
      </div>

      <main>
        {/* Stat bar */}
        <section className="border-b border-cobalt-100 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 sm:grid-cols-4 sm:px-8">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 60}>
                <div className="text-center">
                  <p className="font-display text-3xl font-black italic text-cobalt-600">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-widest text-gray-500">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Explainer */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                  what it is
                </p>
                <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                  A coffee&apos;s worth of focus, in your pocket
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-600">
                  QUICK is a sublingual energy spray: natural caffeine that
                  absorbs through the tissue in your mouth instead of the slow
                  route through your stomach. Two sprays deliver 64 mg of
                  caffeine — about two-thirds of a coffee — paired with
                  L-theanine for the smoothest version of alert you&apos;ve
                  felt.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["fast acting", "dose control", "no crash"].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full bg-mint-100 px-4 py-1.5 text-xs font-semibold lowercase text-cobalt-800"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <Image
                src="/images/product-pump.webp"
                alt="QUICK Energy Spray spraying a fine mist"
                width={880}
                height={1168}
                className="mx-auto w-full max-w-md rounded-2xl shadow-[0_38px_60px_-20px_rgba(12,22,96,0.35)]"
              />
            </Reveal>
          </div>
        </section>

        {/* Moments */}
        <section className="bg-cobalt-50 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                when you spray
              </p>
              <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                Made for the moments that need you sharp
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {MOMENTS.map((moment, i) => (
                <Reveal key={moment.title} delay={i * 60}>
                  <div className="group h-full overflow-hidden rounded-2xl bg-white shadow-[0_20px_40px_-24px_rgba(12,22,96,0.25)]">
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <Image
                        src={moment.image}
                        alt={moment.alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-500 [transition-timing-function:var(--ease-out-quart)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-black uppercase italic text-cobalt-950">
                        {moment.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
                        {moment.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                how it works
              </p>
              <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                Spray. Wait. Go.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Spray",
                  text: "1–3 sprays on your tongue. Cool Mint hits first — the caffeine is right behind it.",
                },
                {
                  step: "02",
                  title: "Wait",
                  text: "Give it 5–15 minutes. Sublingual absorption skips the stomach, so it's already working.",
                },
                {
                  step: "03",
                  title: "Go",
                  text: "Smooth focus for hours. Need more later? Wait 20 minutes between rounds, max 12 sprays a day.",
                },
              ].map((item, i) => (
                <Reveal key={item.step} delay={i * 80}>
                  <div className="h-full rounded-2xl border border-cobalt-100 bg-white p-8">
                    <p className="text-sm font-bold text-cobalt-400">
                      {item.step}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-black uppercase italic text-cobalt-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Dose control */}
        <section className="bg-cobalt-600 py-20 text-white sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint-300">
                you control the dose
              </p>
              <h2 className="font-display mt-3 max-w-2xl text-4xl font-black uppercase italic tracking-tight sm:text-5xl">
                From a nudge to a full coffee
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {DOSE_GUIDE.map((dose, i) => (
                <Reveal key={dose.sprays} delay={i * 80}>
                  <div className="flex h-full flex-col rounded-2xl bg-white/10 p-8 backdrop-blur">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-6xl font-black italic text-mint-300">
                        {dose.sprays}
                      </span>
                      <span className="text-sm text-cobalt-100">
                        spray{dose.sprays > 1 ? "s" : ""}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-bold">
                      {dose.caffeine} caffeine
                    </p>
                    <p className="text-sm text-cobalt-100">≈ {dose.equals}</p>
                    <p className="mt-4 text-sm font-semibold text-mint-200">
                      {dose.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Ingredients */}
        <section id="ingredients" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                what&apos;s inside
              </p>
              <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                Five ingredients that earn their spot
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INGREDIENTS.map((ing, i) => (
                <Reveal key={ing.name} delay={i * 60}>
                  <div className="h-full rounded-2xl bg-cobalt-50 p-7">
                    <p className="text-xs font-bold text-cobalt-500">
                      {ing.amount}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-cobalt-950">
                      {ing.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {ing.role}
                    </p>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={300}>
                <div className="flex h-full items-center rounded-2xl border-2 border-dashed border-cobalt-200 p-7">
                  <p className="text-sm leading-relaxed text-gray-600">
                    That&apos;s it. No sugar, no calories, no dyes, no mystery
                    blends — the full label is right below.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Supplement facts + comparison */}
        <section className="bg-cobalt-50 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                  straight off the label
                </p>
                <h2 className="font-display mb-8 mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950">
                  Read the label
                </h2>
                <SupplementFacts />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                  the old way vs. quick
                </p>
                <h2 className="font-display mb-8 mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950">
                  Retire the energy drink
                </h2>
                <div className="overflow-hidden rounded-xl border border-cobalt-100 bg-white">
                  <div className="grid grid-cols-2 bg-cobalt-100/60 text-sm font-bold text-cobalt-950">
                    <p className="px-5 py-3 text-gray-500">Energy drinks</p>
                    <p className="border-l border-cobalt-100 px-5 py-3 text-cobalt-600">
                      QUICK
                    </p>
                  </div>
                  {COMPARISON.map(([them, us]) => (
                    <div
                      key={us}
                      className="grid grid-cols-2 border-t border-cobalt-100 text-sm"
                    >
                      <p className="px-5 py-4 text-gray-500">{them}</p>
                      <p className="border-l border-cobalt-100 px-5 py-4 font-medium text-cobalt-950">
                        {us}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Flavor */}
        <section className="relative overflow-hidden bg-cobalt-950 py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <Image
                src="/images/flavor-mint.webp"
                alt="QUICK Energy Spray bottle among fresh mint leaves and ice"
                width={1024}
                height={1024}
                className="w-full rounded-2xl object-cover"
              />
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint-300">
                  flavor 01
                </p>
                <h2 className="font-display mt-3 text-5xl font-black uppercase italic tracking-tight text-mint-200 sm:text-6xl">
                  Cool Mint
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-cobalt-100">
                  Cold, clean, and gone in a second — a mint sharp enough to
                  double as a breath spray, with none of the bitterness you
                  brace for from caffeine. More flavors are on the bench,
                  warming up.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                the word on quick
              </p>
              <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                Sprayers gonna spray
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {REVIEWS.map((review, i) => (
                <Reveal key={review.name} delay={i * 60}>
                  <figure className="h-full rounded-2xl bg-cobalt-50 p-7">
                    <p aria-hidden="true" className="tracking-tight text-cobalt-600">
                      ★★★★★
                    </p>
                    <blockquote className="mt-3 leading-relaxed text-cobalt-950">
                      “{review.text}”
                    </blockquote>
                    <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      {review.name} · early customer
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Buy */}
        <section id="buy" className="bg-cobalt-50 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal>
              <Image
                src="/images/bundle-six.webp"
                alt="Six QUICK Energy Spray bottles arranged in two rows"
                width={1024}
                height={1024}
                className="mx-auto w-full max-w-md rounded-2xl shadow-[0_38px_60px_-20px_rgba(12,22,96,0.35)]"
              />
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                  grab yours
                </p>
                <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                  Pick your pack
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
        <section id="faq" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cobalt-500">
                questions
              </p>
              <h2 className="font-display mt-3 text-4xl font-black uppercase italic tracking-tight text-cobalt-950 sm:text-5xl">
                Before you ask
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

        {/* Final CTA over campaign imagery */}
        <section className="relative overflow-hidden bg-cobalt-600 text-white">
          <Image
            src="/images/banner-wide.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="relative mx-auto max-w-2xl px-5 py-24 text-center sm:px-8 sm:py-32">
            <Reveal>
              <h2 className="font-display text-4xl font-black uppercase italic tracking-tight sm:text-5xl">
                Energy that keeps up with you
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
