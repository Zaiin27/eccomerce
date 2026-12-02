"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/format";
import { swatchFor } from "@/lib/catalog-data";
import {
  CheckIcon,
  LeafIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/icons";

export type PurchaseProduct = {
  slug: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  colors: string[];
  options: {
    label: string;
    choices: { name: string; priceDelta: number; swatch?: string }[];
  }[];
  materials: string;
  dimensions: string;
  care: string;
  stockCount: number;
};

export function ProductPurchase({ product }: { product: PurchaseProduct }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [openPanel, setOpenPanel] = useState<string | null>("materials");
  const [added, setAdded] = useState(false);

  const initialSelection = useMemo(() => {
    const selection: Record<string, string> = {};
    product.options.forEach((group) => {
      if (group.choices[0]) selection[group.label] = group.choices[0].name;
    });
    return selection;
  }, [product.options]);

  const [selection, setSelection] = useState<Record<string, string>>(initialSelection);

  const unitPrice = useMemo(() => {
    let total = product.price;
    product.options.forEach((group) => {
      const chosen = group.choices.find(
        (choice) => choice.name === selection[group.label],
      );
      if (chosen) total += chosen.priceDelta;
    });
    return total;
  }, [product.options, product.price, selection]);

  const variantLabel = useMemo(() => {
    const parts = product.options
      .map((group) => selection[group.label])
      .filter(Boolean);
    return parts.join(" · ") || undefined;
  }, [product.options, selection]);

  const add = (redirect?: boolean) => {
    addItem({
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      unitPrice,
      quantity,
      variant: variantLabel,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
    if (redirect) {
      router.push("/checkout");
    }
  };

  const panels = [
    { id: "materials", title: "Materials & finish", body: product.materials },
    { id: "dimensions", title: "Dimensions", body: product.dimensions },
    { id: "care", title: "Care", body: product.care },
    {
      id: "delivery",
      title: "Delivery & returns",
      body: "Small parcels ship in 2–3 business days. Larger furniture is made to order and delivered by a two-person team within 2–4 weeks. 100-night home trial on everything.",
    },
  ];

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <p className="font-display text-3xl">{formatPrice(unitPrice)}</p>
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <>
            <span className="text-sm text-ink-muted line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
            <span className="rounded-full bg-sage-600 px-2.5 py-1 text-[10px] uppercase tracking-widest-xs text-sand-50">
              Save {formatPrice(product.compareAtPrice - product.price)}
            </span>
          </>
        )}
      </div>
      {variantLabel && Object.keys(initialSelection).length > 0 && (
        <p className="mt-1 text-xs text-ink-muted">Selected: {variantLabel}</p>
      )}

      <div className="mt-8 space-y-7">
        {product.options.map((group) => (
          <div key={group.label}>
            <div className="flex items-baseline justify-between">
              <p className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
                {group.label}
              </p>
              <p className="text-[12px] text-ink-soft">{selection[group.label]}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {group.choices.map((choice) => {
                const active = selection[group.label] === choice.name;
                return (
                  <button
                    key={choice.name}
                    type="button"
                    onClick={() =>
                      setSelection((current) => ({
                        ...current,
                        [group.label]: choice.name,
                      }))
                    }
                    className={`group relative rounded-full border px-4 py-2 text-[13px] transition ${
                      active
                        ? "border-espresso bg-espresso text-sand-100"
                        : "border-sand-300 text-ink-soft hover:border-sand-400"
                    }`}
                  >
                    {group.choices.length > 2 || !choice.swatch ? (
                      <>
                        {choice.name}
                        {choice.priceDelta !== 0 && (
                          <span className="ml-1.5 text-[11px] opacity-70">
                            {choice.priceDelta > 0 ? "+" : "−"}
                            {formatPrice(Math.abs(choice.priceDelta))}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span
                          className="h-4 w-4 rounded-full ring-1 ring-inset ring-black/10"
                          style={{ backgroundColor: choice.swatch ?? swatchFor(choice.name) }}
                        />
                        {choice.name}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {product.colors.length > 0 && product.options.length === 0 && (
          <div>
            <p className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
              Available in
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              {product.colors.map((color) => (
                <span key={color} className="flex items-center gap-1.5 text-[12px] text-ink-soft">
                  <span
                    className="h-5 w-5 rounded-full ring-1 ring-inset ring-black/10"
                    style={{ backgroundColor: swatchFor(color) }}
                  />
                  {color}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center rounded-full border border-sand-300">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3.5 py-3 text-ink-soft transition hover:text-clay-600"
            aria-label="Decrease quantity"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="px-3.5 py-3 text-ink-soft transition hover:text-clay-600"
            aria-label="Increase quantity"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-ink-muted">
          {product.stockCount > 8
            ? "In stock — ships this week"
            : product.stockCount > 0
              ? `Only ${product.stockCount} left in this batch`
              : "Back in production — join the waitlist"}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => add()}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-8 py-4 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
        >
          {added ? (
            <>
              <CheckIcon className="h-4 w-4" /> Added to bag
            </>
          ) : (
            <>Add to bag · {formatPrice(unitPrice * quantity)}</>
          )}
        </button>
        <button
          type="button"
          onClick={() => add(true)}
          className="rounded-full border border-espresso px-8 py-4 text-[11px] uppercase tracking-widest-xs text-espresso transition hover:border-clay-600 hover:text-clay-600"
        >
          Buy now
        </button>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl bg-sand-100 p-5 text-[12px] text-ink-soft sm:grid-cols-2">
        <span className="flex items-center gap-2">
          <TruckIcon className="h-4 w-4 text-clay-500" /> Free delivery over $500
        </span>
        <span className="flex items-center gap-2">
          <ShieldIcon className="h-4 w-4 text-clay-500" /> 5-year warranty
        </span>
        <span className="flex items-center gap-2">
          <LeafIcon className="h-4 w-4 text-clay-500" /> FSC-certified materials
        </span>
        <span className="flex items-center gap-2">
          <CheckIcon className="h-4 w-4 text-clay-500" /> 100-night home trial
        </span>
      </div>

      <div className="mt-8 divide-y divide-sand-200 border-y border-sand-200">
        {panels.map((panel) => (
          <div key={panel.id}>
            <button
              type="button"
              onClick={() => setOpenPanel(openPanel === panel.id ? null : panel.id)}
              className="flex w-full items-center justify-between py-4 text-left"
            >
              <span className="font-display text-[17px]">{panel.title}</span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border border-sand-300 text-ink-soft transition ${
                  openPanel === panel.id ? "rotate-45 border-clay-500 text-clay-600" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                openPanel === panel.id
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="overflow-hidden pb-4 text-[13px] leading-relaxed text-ink-muted">
                {panel.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-ink-muted">
        Questions about fit, fabric or finish?{" "}
        <Link href="mailto:studio@zenvocraft.com" className="text-clay-600 underline-offset-4 hover:underline">
          Ask the studio
        </Link>{" "}
        and we&apos;ll reply within a day with real answers.
      </p>
    </div>
  );
}
