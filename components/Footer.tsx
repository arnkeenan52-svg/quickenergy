import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SUPPLEMENT_FACTS } from "@/lib/nutrition";

export function Footer() {
  return (
    <footer className="bg-cobalt-950 text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <span className="text-[30px]">
              <Logo />
            </span>
            <p className="mt-4 text-sm leading-relaxed text-cobalt-200">
              Energy + focus in your pocket. Natural caffeine you spray, not
              sip — fast acting, zero sugar, no crash.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 text-sm sm:gap-16">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-cobalt-300">
                Shop
              </p>
              <ul className="space-y-2 text-cobalt-100">
                <li>
                  <Link href="/product" className="hover:text-white">
                    Energy Spray
                  </Link>
                </li>
                <li>
                  <Link href="/#buy" className="hover:text-white">
                    Bundles
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-white">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-cobalt-300">
                Legal
              </p>
              <ul className="space-y-2 text-cobalt-100">
                <li>
                  <Link href="/policies#refund" className="hover:text-white">
                    Refund policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies#shipping" className="hover:text-white">
                    Shipping policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies#privacy" className="hover:text-white">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies#terms" className="hover:text-white">
                    Terms of service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-cobalt-300">
            {SUPPLEMENT_FACTS.disclaimer}
          </p>
          <p className="mt-4 text-xs text-cobalt-400">
            © {new Date().getFullYear()} QUICK. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
