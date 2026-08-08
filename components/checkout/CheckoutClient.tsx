"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/components/CartContext";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { Field, Select } from "@/components/checkout/fields";
import { CardBrandIcons } from "@/components/checkout/PaymentMarks";

const SHIPPING_METHODS = [
  { id: "standard", label: "Standard Shipping", eta: "3–5 business days", price: 4.95 },
  { id: "express", label: "Express Shipping", eta: "1–2 business days", price: 12.95 },
] as const;

const COUNTRIES = [
  "United States",
  "Denmark",
  "Germany",
  "Netherlands",
  "Norway",
  "Sweden",
  "United Kingdom",
];

const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont",
  "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

function BillingAddressFields({ prefix }: { prefix: string }) {
  return (
    <div className="space-y-3">
      <Select label="Country/Region" name={`${prefix}-country`} options={COUNTRIES} />
      <div className="grid grid-cols-2 gap-3">
        <Field label="First name" name={`${prefix}-given-name`} required />
        <Field label="Last name" name={`${prefix}-family-name`} required />
      </div>
      <Field label="Address" name={`${prefix}-address`} required />
      <Field label="Apartment, suite, etc. (optional)" name={`${prefix}-address2`} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Field label="City" name={`${prefix}-city`} required />
        <Field label="State" name={`${prefix}-state`} />
        <Field
          label="ZIP code"
          name={`${prefix}-zip`}
          required
          className="col-span-2 sm:col-span-1"
        />
      </div>
    </div>
  );
}

export function CheckoutClient() {
  const { lines, subtotal, count, hydrated } = useCart();
  const router = useRouter();
  const [shipping, setShipping] = useState<string>("standard");
  const [billingSame, setBillingSame] = useState(true);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [country, setCountry] = useState("United States");
  const [submitting, setSubmitting] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [discountApplied, setDiscountApplied] = useState(false);

  const freeShipping = useMemo(
    () => lines.some((l) => l.bundleId !== "1-pack"),
    [lines],
  );
  const shippingPrice =
    freeShipping && shipping === "standard"
      ? 0
      : (SHIPPING_METHODS.find((m) => m.id === shipping)?.price ?? 0);
  const total = Math.max(0, subtotal - discount) + shippingPrice;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setSubmitting(true);
    // Demo checkout — no payment is processed.
    const orderNumber = `Q${String(Math.floor(1000 + Math.random() * 9000))}`;
    setTimeout(() => {
      try {
        sessionStorage.setItem(
          "quick-last-order",
          JSON.stringify({
            orderNumber,
            email,
            firstName,
            total,
            subtotal,
            discount,
            shippingPrice,
            lines,
          }),
        );
        localStorage.removeItem("quick-cart-v1");
      } catch {
        /* storage unavailable — confirmation page falls back to defaults */
      }
      window.location.href = "/checkout/confirmation";
    }, 900);
  };

  if (!hydrated) {
    return <div className="min-h-screen bg-white" />;
  }

  if (count === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center">
        <span className="text-[34px]">
          <Logo color="#1b2fd9" />
        </span>
        <p className="text-gray-600">Your cart is empty.</p>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="rounded-lg bg-cobalt-600 px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-700"
        >
          Back to the shop
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[14px] text-[#333] lg:bg-[linear-gradient(90deg,#ffffff_50%,#fafafa_50%)]">
      {/* Checkout header */}
      <header className="border-b border-[#e6e6e6] bg-white lg:bg-transparent">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" aria-label="Back to QUICK" className="text-[24px]">
            <Logo color="#1b2fd9" />
          </Link>
          <Link href="/" aria-label="Continue shopping" className="text-cobalt-600">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7h12l1.5 13.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7Z" />
              <path d="M8.5 9.5V6a3.5 3.5 0 1 1 7 0v3.5" />
            </svg>
          </Link>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl lg:min-h-[calc(100vh-73px)] lg:grid-cols-[57%_43%]">
        {/* Mobile order summary toggle */}
        <details className="border-b border-[#e6e6e6] bg-[#fafafa] lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-cobalt-600 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2 text-sm">
              Show order summary
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M2 4.5 6 8.5 10 4.5" />
              </svg>
            </span>
            <span className="text-base font-semibold text-[#333]">
              ${total.toFixed(2)}
            </span>
          </summary>
          <div className="border-t border-[#e6e6e6] px-5 py-5">
            <OrderSummary
              shippingPrice={shippingPrice}
              freeShipping={freeShipping}
              discount={discount}
              applied={discountApplied}
              onDiscount={(amount, applied) => {
                setDiscount(amount);
                setDiscountApplied(applied);
              }}
            />
          </div>
        </details>

        {/* Form column */}
        <main className="bg-white px-5 py-8 lg:border-r lg:border-[#e6e6e6] lg:px-8 lg:py-10">
          <form onSubmit={handleSubmit}>
            {/* Express checkout (demo buttons) */}
            <fieldset>
              <legend className="mx-auto mb-3 block w-full text-center text-sm text-[#707070]">
                Express checkout
              </legend>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  title="Demo store — express checkout unavailable"
                  className="flex h-12 items-center justify-center rounded-md bg-[#5a31f4] text-[17px] font-medium italic text-white"
                >
                  shop<span className="font-bold">Pay</span>
                </button>
                <button
                  type="button"
                  title="Demo store — express checkout unavailable"
                  className="flex h-12 items-center justify-center rounded-md bg-[#ffc439] text-[17px] font-bold italic"
                >
                  <span className="text-[#253b80]">Pay</span>
                  <span className="text-[#179bd7]">Pal</span>
                </button>
                <button
                  type="button"
                  title="Demo store — express checkout unavailable"
                  className="flex h-12 items-center justify-center gap-1.5 rounded-md bg-black text-[16px] font-medium text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.7-.2-2.5H12v4.7h6.5c-.3 1.5-1.1 2.8-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z" />
                    <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z" />
                    <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10 0 12s.4 3.8 1.2 5.4l4-3.1z" />
                    <path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.6 1.8L20 3.1C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.7-5 6.8-5z" />
                  </svg>
                  Pay
                </button>
              </div>
            </fieldset>

            <div className="my-6 flex items-center gap-4 text-xs uppercase text-[#707070]">
              <span className="h-px flex-1 bg-[#e6e6e6]" />
              or
              <span className="h-px flex-1 bg-[#e6e6e6]" />
            </div>

            {/* Contact */}
            <section>
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-lg font-semibold text-[#1a1a1a]">
                  Contact
                </h2>
                <p className="text-sm text-[#707070]">
                  Have an account?{" "}
                  <span className="cursor-pointer text-cobalt-600 underline">
                    Log in
                  </span>
                </p>
              </div>
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label className="mt-3 flex items-center gap-2.5 text-sm text-[#333]">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4.5 w-4.5 accent-cobalt-600"
                />
                Email me with news and offers
              </label>
            </section>

            {/* Delivery */}
            <section className="mt-8">
              <h2 className="mb-3 text-lg font-semibold text-[#1a1a1a]">
                Delivery
              </h2>
              <div className="space-y-3">
                <Select
                  label="Country/Region"
                  name="country"
                  autoComplete="country"
                  options={COUNTRIES}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <Field
                    label="First name"
                    name="given-name"
                    autoComplete="given-name"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  <Field label="Last name" name="family-name" autoComplete="family-name" required />
                </div>
                <Field label="Address" name="address" autoComplete="address-line1" required />
                <Field
                  label="Apartment, suite, etc. (optional)"
                  name="address2"
                  autoComplete="address-line2"
                />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <Field label="City" name="city" autoComplete="address-level2" required />
                  {country === "United States" ? (
                    <Select
                      label="State"
                      name="state"
                      autoComplete="address-level1"
                      options={US_STATES}
                      required
                    />
                  ) : (
                    <Field label="Region (optional)" name="state" autoComplete="address-level1" />
                  )}
                  <Field
                    label="ZIP code"
                    name="zip"
                    autoComplete="postal-code"
                    required
                    className="col-span-2 sm:col-span-1"
                  />
                </div>
                <Field
                  label="Phone (optional)"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
            </section>

            {/* Shipping method */}
            <section className="mt-8">
              <h2 className="mb-3 text-lg font-semibold text-[#1a1a1a]">
                Shipping method
              </h2>
              <div className="overflow-hidden rounded-md border border-[#d9d9d9]">
                {SHIPPING_METHODS.map((method, i) => {
                  const isSelected = shipping === method.id;
                  const price =
                    freeShipping && method.id === "standard" ? 0 : method.price;
                  return (
                    <label
                      key={method.id}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 transition-colors ${
                        i > 0 ? "border-t border-[#d9d9d9]" : ""
                      } ${isSelected ? "bg-cobalt-50/60 outline outline-1 -outline-offset-1 outline-cobalt-600" : "bg-white"}`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping-method"
                          value={method.id}
                          checked={isSelected}
                          onChange={() => setShipping(method.id)}
                          className="h-[18px] w-[18px] accent-cobalt-600"
                        />
                        <span>
                          <span className="block text-sm">{method.label}</span>
                          <span className="block text-xs text-[#707070]">
                            {method.eta}
                          </span>
                        </span>
                      </span>
                      <span className="text-sm font-semibold">
                        {price === 0 ? "Free" : `$${price.toFixed(2)}`}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Payment */}
            <section className="mt-8">
              <h2 className="mb-1 text-lg font-semibold text-[#1a1a1a]">
                Payment
              </h2>
              <p className="mb-3 text-xs text-[#707070]">
                All transactions are secure and encrypted.
                <span className="ml-1 font-semibold text-cobalt-700">
                  Demo store — no payment will be processed.
                </span>
              </p>
              <div className="overflow-hidden rounded-md border border-[#d9d9d9]">
                <div className="flex items-center justify-between border-b border-[#d9d9d9] bg-cobalt-50/60 px-4 py-3.5 outline outline-1 -outline-offset-1 outline-cobalt-600">
                  <span className="text-sm">Credit card</span>
                  <CardBrandIcons />
                </div>
                <div className="space-y-3 bg-[#fafafa] p-4">
                  <Field
                    label="Card number"
                    name="cc-number"
                    inputMode="numeric"
                    required
                    icon="lock"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Expiration date (MM / YY)"
                      name="cc-exp"
                      inputMode="numeric"
                      required
                    />
                    <Field
                      label="Security code"
                      name="cc-csc"
                      inputMode="numeric"
                      required
                      icon="help"
                    />
                  </div>
                  <Field
                    label="Name on card"
                    name="cc-name"
                    autoComplete="cc-name"
                    required
                  />
                  <label className="flex items-center gap-2.5 pt-1 text-sm">
                    <input
                      type="checkbox"
                      checked={billingSame}
                      onChange={(e) => setBillingSame(e.target.checked)}
                      className="h-4.5 w-4.5 accent-cobalt-600"
                    />
                    Use shipping address as billing address
                  </label>
                  {!billingSame && (
                    <div className="border-t border-[#d9d9d9] pt-4">
                      <h3 className="mb-3 text-sm font-semibold text-[#1a1a1a]">
                        Billing address
                      </h3>
                      <BillingAddressFields prefix="billing" />
                    </div>
                  )}
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={submitting}
              className="mt-8 w-full rounded-md bg-cobalt-600 py-4 text-base font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-cobalt-700 active:scale-[0.99] disabled:opacity-70"
            >
              {submitting ? "Processing…" : "Pay now"}
            </button>

            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#e6e6e6] pt-4 text-xs text-cobalt-600">
              <Link href="/policies#refund" className="underline">
                Refund policy
              </Link>
              <Link href="/policies#shipping" className="underline">
                Shipping policy
              </Link>
              <Link href="/policies#privacy" className="underline">
                Privacy policy
              </Link>
              <Link href="/policies#terms" className="underline">
                Terms of service
              </Link>
            </div>
          </form>
        </main>

        {/* Order summary column (desktop) */}
        <aside className="hidden bg-[#fafafa] px-8 py-10 lg:block">
          <div className="sticky top-10">
            <OrderSummary
              shippingPrice={shippingPrice}
              freeShipping={freeShipping}
              discount={discount}
              applied={discountApplied}
              onDiscount={(amount, applied) => {
                setDiscount(amount);
                setDiscountApplied(applied);
              }}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
