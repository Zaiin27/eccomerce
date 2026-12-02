"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, lineKey } from "@/components/cart/CartProvider";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_OPTIONS,
  computeTotals,
  formatPrice,
} from "@/lib/format";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
} from "@/components/icons";

type Form = {
  email: string;
  fullName: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  shippingMethod: string;
  giftNote: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

const EMPTY: Form = {
  email: "",
  fullName: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "United States",
  shippingMethod: "standard",
  giftNote: "",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

const STEPS = ["Contact", "Delivery", "Payment"];

export function CheckoutFlow() {
  const { items, subtotal, updateQuantity, removeItem, clear, hydrated } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [promo, setPromo] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoMessage, setPromoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const discount = appliedPromo ? Math.round(subtotal * 0.1) : 0;
  const totals = useMemo(
    () => computeTotals(subtotal - discount, form.shippingMethod),
    [subtotal, discount, form.shippingMethod],
  );

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  }

  function validateStep(index: number) {
    const next: Record<string, string> = {};
    if (index === 0) {
      if (!form.fullName.trim()) next.fullName = "We need a name for the delivery";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = "Enter a valid email";
      if (!form.address1.trim()) next.address1 = "Street address is required";
      if (!form.city.trim()) next.city = "City is required";
      if (!form.postalCode.trim()) next.postalCode = "Postcode is required";
    }
    if (index === 2) {
      if (!form.cardName.trim()) next.cardName = "Name on card is required";
      if (form.cardNumber.replace(/\s/g, "").length < 15)
        next.cardNumber = "Enter a 16-digit card number";
      if (!/^\d{2}\/\d{2}$/.test(form.expiry)) next.expiry = "Use MM/YY";
      if (form.cvc.length < 3) next.cvc = "3–4 digits";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setStep((current) => Math.min(STEPS.length - 1, current + 1));
  }

  async function placeOrder() {
    if (!validateStep(2)) return;
    setSubmitting(true);
    setServerError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items: items.map((item) => ({
            slug: item.slug,
            quantity: item.quantity,
            variant: item.variant,
          })),
          shippingMethod: form.shippingMethod,
          giftNote: form.giftNote,
          promo: appliedPromo,
        }),
      });
      const payload = (await response.json()) as {
        orderNumber?: string;
        error?: string;
      };
      if (!response.ok || !payload.orderNumber) {
        throw new Error(payload.error ?? "We could not place this order");
      }
      clear();
      router.push(`/orders/${payload.orderNumber}`);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center">
        <p className="font-display text-3xl">Your bag is empty</p>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Add a piece or two and we&apos;ll get your order moving. Everything ships from the
          workshop within days.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex rounded-full bg-espresso px-7 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
        >
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-24 pt-10 sm:px-8 lg:grid-cols-[1.25fr_0.85fr]">
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-ink-muted transition hover:text-clay-600"
        >
          <ChevronLeftIcon className="h-4 w-4" /> Continue shopping
        </Link>

        <h1 className="mt-6 font-display text-[clamp(2rem,3.4vw,2.8rem)] font-light leading-tight">
          Checkout
        </h1>

        {/* Steps */}
        <ol className="mt-8 flex items-center gap-3 text-[11px] uppercase tracking-widest-xs">
          {STEPS.map((label, index) => (
            <li key={label} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => index < step && setStep(index)}
                className={`flex items-center gap-2 ${
                  index <= step ? "text-espresso" : "text-ink-muted"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border text-[11px] transition ${
                    index < step
                      ? "border-clay-600 bg-clay-600 text-sand-50"
                      : index === step
                        ? "border-espresso bg-espresso text-sand-50"
                        : "border-sand-300"
                  }`}
                >
                  {index < step ? <CheckIcon className="h-3.5 w-3.5" /> : index + 1}
                </span>
                {label}
              </button>
              {index < STEPS.length - 1 && <span className="h-px w-6 bg-sand-300" />}
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-2xl border border-sand-200 bg-sand-50 p-6 sm:p-8">
          {step === 0 && (
            <div className="animate-fade-in">
              <h2 className="font-display text-xl">Where should it go?</h2>
              <p className="mt-1 text-[13px] text-ink-muted">
                We&apos;ll send tracking and a delivery window to this email.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Full name" value={form.fullName} error={errors.fullName} onChange={(v) => set("fullName", v)} placeholder="Rowan Ellis" />
                <Field label="Email" type="email" value={form.email} error={errors.email} onChange={(v) => set("email", v)} placeholder="rowan@home.com" />
                <Field label="Street address" value={form.address1} error={errors.address1} onChange={(v) => set("address1", v)} placeholder="14 Alder Lane" className="sm:col-span-2" />
                <Field label="Apartment, floor (optional)" value={form.address2} onChange={(v) => set("address2", v)} placeholder="Apt 3B" className="sm:col-span-2" />
                <Field label="City" value={form.city} error={errors.city} onChange={(v) => set("city", v)} placeholder="Portland" />
                <Field label="State / region" value={form.state} onChange={(v) => set("state", v)} placeholder="Oregon" />
                <Field label="Postcode" value={form.postalCode} error={errors.postalCode} onChange={(v) => set("postalCode", v)} placeholder="97209" />
                <label className="block">
                  <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">Country</span>
                  <select
                    value={form.country}
                    onChange={(event) => set("country", event.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
                  >
                    {["United States", "Canada", "United Kingdom", "Germany", "Netherlands", "Australia"].map(
                      (country) => (
                        <option key={country}>{country}</option>
                      ),
                    )}
                  </select>
                </label>
                <Field label="Phone (for delivery day)" value={form.phone} onChange={(v) => set("phone", v)} placeholder="+1 555 0134" />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="font-display text-xl">Choose a delivery speed</h2>
              <p className="mt-1 text-[13px] text-ink-muted">
                Large furniture is scheduled by phone once it leaves the workshop.
              </p>
              <div className="mt-6 space-y-3">
                {SHIPPING_OPTIONS.map((option) => {
                  const free = option.id === "standard" && subtotal >= FREE_SHIPPING_THRESHOLD;
                  const active = form.shippingMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => set("shippingMethod", option.id)}
                      className={`flex w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition ${
                        active
                          ? "border-espresso bg-sand-100"
                          : "border-sand-300 hover:border-sand-400"
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border transition ${
                            active ? "border-espresso bg-espresso text-sand-50" : "border-sand-400"
                          }`}
                        >
                          {active && <CheckIcon className="h-3 w-3" />}
                        </span>
                        <span>
                          <span className="block text-[15px]">{option.label}</span>
                          <span className="mt-0.5 block text-[12px] text-ink-muted">
                            {option.detail}
                          </span>
                        </span>
                      </span>
                      <span className="whitespace-nowrap text-[14px] font-medium">
                        {free ? "Free" : option.price === 0 ? "Free" : formatPrice(option.price)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <label className="mt-6 block">
                <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
                  Gift note (optional)
                </span>
                <textarea
                  rows={3}
                  value={form.giftNote}
                  onChange={(event) => set("giftNote", event.target.value)}
                  placeholder="Hand-written by our studio and tucked into the box."
                  className="mt-1.5 w-full resize-none rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl">Payment</h2>
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest-xs text-ink-muted">
                  <LockIcon className="h-3.5 w-3.5" /> Encrypted
                </span>
              </div>
              <p className="mt-1 text-[13px] text-ink-muted">
                Demo store — use any numbers. No card is charged and nothing is stored.
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Name on card" value={form.cardName} error={errors.cardName} onChange={(v) => set("cardName", v)} placeholder="Rowan Ellis" className="sm:col-span-2" />
                <Field
                  label="Card number"
                  value={form.cardNumber}
                  error={errors.cardNumber}
                  onChange={(value) =>
                    set(
                      "cardNumber",
                      value
                        .replace(/\D/g, "")
                        .slice(0, 16)
                        .replace(/(.{4})/g, "$1 ")
                        .trim(),
                    )
                  }
                  placeholder="4242 4242 4242 4242"
                  className="sm:col-span-2"
                />
                <Field
                  label="Expiry"
                  value={form.expiry}
                  error={errors.expiry}
                  onChange={(value) => {
                    const digits = value.replace(/\D/g, "").slice(0, 4);
                    set("expiry", digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);
                  }}
                  placeholder="09/29"
                />
                <Field
                  label="CVC"
                  value={form.cvc}
                  error={errors.cvc}
                  onChange={(value) => set("cvc", value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="123"
                />
              </div>
              {serverError && (
                <p className="mt-5 rounded-lg bg-clay-500/10 px-4 py-3 text-[13px] text-clay-600">
                  {serverError}
                </p>
              )}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-4">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((current) => current - 1)}
                className="text-[11px] uppercase tracking-widest-xs text-ink-muted transition hover:text-clay-600"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-8 py-4 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
              >
                Continue
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={placeOrder}
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-clay-600 px-8 py-4 text-[11px] uppercase tracking-widest-xs text-sand-50 transition hover:bg-espresso disabled:opacity-60"
              >
                {submitting ? "Placing order…" : `Pay ${formatPrice(totals.total)}`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-2xl border border-sand-200 bg-sand-100 p-6">
          <p className="font-display text-lg">Order summary</p>
          <ul className="mt-5 space-y-4">
            {items.map((item) => {
              const key = lineKey(item);
              return (
                <li key={key} className="flex gap-4">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-sand-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-[15px] leading-snug">{item.name}</p>
                    {item.variant && (
                      <p className="mt-0.5 text-[11px] text-ink-muted">{item.variant}</p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full border border-sand-300 bg-sand-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(key, item.quantity - 1)}
                          className="px-2 py-1 text-ink-soft hover:text-clay-600"
                          aria-label="Decrease quantity"
                        >
                          <MinusIcon className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center text-[12px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(key, item.quantity + 1)}
                          className="px-2 py-1 text-ink-soft hover:text-clay-600"
                          aria-label="Increase quantity"
                        >
                          <PlusIcon className="h-3 w-3" />
                        </button>
                      </span>
                      <span className="text-[13px] font-medium">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(key)}
                    className="self-start text-[11px] text-ink-muted hover:text-clay-600"
                    aria-label={`Remove ${item.name}`}
                  >
                    ×
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-sand-300 pt-5">
            <div className="flex gap-2">
              <input
                value={promo}
                onChange={(event) => setPromo(event.target.value.toUpperCase())}
                placeholder="Promo code (try ZEN10)"
                className="flex-1 rounded-lg border border-sand-300 bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500"
              />
              <button
                type="button"
                onClick={() => {
                  if (promo.trim().toUpperCase() === "ZEN10") {
                    setAppliedPromo("ZEN10");
                    setPromoMessage("10% off applied");
                  } else {
                    setAppliedPromo(null);
                    setPromoMessage("That code isn't active right now");
                  }
                }}
                className="rounded-lg border border-sand-300 px-4 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:border-clay-500 hover:text-clay-600"
              >
                Apply
              </button>
            </div>
            {promoMessage && (
              <p className="mt-2 text-[12px] text-ink-muted animate-fade-in">{promoMessage}</p>
            )}
          </div>

          <dl className="mt-6 space-y-2.5 border-t border-sand-300 pt-5 text-[13px]">
            <div className="flex justify-between">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sage-600">
                <dt>Discount (ZEN10)</dt>
                <dd>−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-muted">Delivery</dt>
              <dd>{totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Estimated tax</dt>
              <dd>{formatPrice(totals.tax)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-sand-300 pt-4">
              <dt className="font-display text-lg">Total</dt>
              <dd className="font-display text-2xl">{formatPrice(totals.total)}</dd>
            </div>
          </dl>

          <p className="mt-5 flex items-start gap-2 text-[12px] leading-relaxed text-ink-muted">
            <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-clay-500" />
            {totals.freeShipping
              ? "Free standard delivery included on this order."
              : `Spend ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal + discount)} more for free standard delivery.`}
          </p>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="text-[11px] uppercase tracking-widest-xs text-ink-muted">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`mt-1.5 w-full rounded-lg border bg-sand-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-clay-500 ${
          error ? "border-clay-500" : "border-sand-300"
        }`}
      />
      {error && <span className="mt-1 block text-[11px] text-clay-600">{error}</span>}
    </label>
  );
}
