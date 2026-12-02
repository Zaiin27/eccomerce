import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOrderByNumber } from "@/lib/queries";
import { computeTotals, formatPrice, formatDate } from "@/lib/format";
import { CheckIcon, ShieldIcon, TruckIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Order confirmed" };

export default async function OrderPage({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;
  const data = await getOrderByNumber(number.toUpperCase());
  if (!data) notFound();

  const { order, items } = data;
  const totals = computeTotals(order.subtotal, order.shippingMethod);
  const eta = new Date(new Date(order.createdAt).getTime() + 6 * 86400000);

  return (
    <div className="mx-auto max-w-[1000px] px-5 pb-24 pt-14 sm:px-8">
      <div className="rounded-3xl border border-sand-200 bg-sand-100 p-8 sm:p-12">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage-600 text-sand-50 animate-scale-in">
          <CheckIcon className="h-6 w-6" />
        </span>
        <p className="mt-6 text-[11px] uppercase tracking-widest-xs text-clay-600">
          Order {order.orderNumber}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight">
          Thank you, {order.fullName.split(" ")[0]}. Your order is confirmed.
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
          A confirmation is on its way to {order.email}. Our studio team reviews every
          order by hand, so you&apos;ll get a personal note with your delivery window within
          one business day.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: TruckIcon, label: "Estimated arrival", value: formatDate(eta) },
            { icon: ShieldIcon, label: "Warranty", value: "5 years, parts and labour" },
            { icon: CheckIcon, label: "Home trial", value: "100 nights, free returns" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-sand-50 p-5">
              <item.icon className="h-5 w-5 text-clay-500" />
              <p className="mt-3 text-[11px] uppercase tracking-widest-xs text-ink-muted">
                {item.label}
              </p>
              <p className="mt-1 text-[14px] text-ink-soft">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h2 className="font-display text-xl">Your pieces</h2>
          <ul className="mt-5 divide-y divide-sand-200 border-y border-sand-200">
            {items.map((item) => (
              <li key={`${item.id}`} className="flex gap-4 py-5">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-sand-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1">
                  <Link
                    href={`/products/${item.productSlug}`}
                    className="font-display text-[17px] hover:text-clay-600"
                  >
                    {item.name}
                  </Link>
                  {item.variant && (
                    <p className="mt-0.5 text-[12px] text-ink-muted">{item.variant}</p>
                  )}
                  <p className="mt-1 text-[12px] text-ink-muted">
                    Qty {item.quantity} · {formatPrice(item.unitPrice)} each
                  </p>
                </div>
                <p className="text-[14px] font-medium">
                  {formatPrice(item.unitPrice * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-xl">Delivering to</h2>
          <address className="mt-4 not-italic text-[14px] leading-relaxed text-ink-soft">
            {order.fullName}
            <br />
            {order.address1}
            {order.address2 ? (
              <>
                <br />
                {order.address2}
              </>
            ) : null}
            <br />
            {order.city}
            {order.state ? `, ${order.state}` : ""} {order.postalCode}
            <br />
            {order.country}
            {order.phone ? (
              <>
                <br />
                {order.phone}
              </>
            ) : null}
          </address>
          {order.giftNote && (
            <div className="mt-6 rounded-2xl bg-sand-100 p-5">
              <p className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
                Gift note
              </p>
              <p className="mt-2 font-display text-[16px] italic text-ink-soft">
                “{order.giftNote}”
              </p>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-sand-200 p-6">
            <p className="font-display text-lg">Payment summary</p>
            <dl className="mt-5 space-y-2.5 text-[13px]">
              <div className="flex justify-between">
                <dt className="text-ink-muted">Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">
                  {order.shippingMethod === "whiteglove"
                    ? "White-glove delivery"
                    : order.shippingMethod === "express"
                      ? "Express delivery"
                      : "Standard delivery"}
                </dt>
                <dd>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-muted">Tax</dt>
                <dd>{formatPrice(order.tax)}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-sand-200 pt-4">
                <dt className="font-display text-lg">Total paid</dt>
                <dd className="font-display text-2xl">{formatPrice(order.total)}</dd>
              </div>
            </dl>
            <p className="mt-4 text-[12px] leading-relaxed text-ink-muted">
              Estimated tax is calculated at {Math.round(totals.tax / Math.max(order.subtotal, 1) * 100)}%
              and nothing has been charged in this demo storefront.
            </p>
            <Link
              href="/shop"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-espresso px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
            >
              Keep browsing
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
