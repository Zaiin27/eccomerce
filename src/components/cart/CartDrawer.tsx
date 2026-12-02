"use client";

import Link from "next/link";
import { useCart, lineKey } from "./CartProvider";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/format";
import {
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
  LockIcon,
} from "@/components/icons";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, count } =
    useCart();

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className={`fixed inset-0 z-[70] ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className={`absolute inset-0 bg-espresso/40 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-sand-50 shadow-[-20px_0_60px_rgba(43,38,32,0.18)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-sand-200 px-6 py-5">
          <div>
            <p className="font-display text-xl">Your bag</p>
            <p className="text-xs uppercase tracking-widest-xs text-ink-muted">
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 text-ink-soft transition hover:bg-sand-200 hover:text-ink"
            aria-label="Close bag"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {items.length > 0 && (
          <div className="border-b border-sand-200 bg-sand-100 px-6 py-4">
            <div className="flex items-center gap-2 text-[13px] text-ink-soft">
              <TruckIcon className="h-4 w-4 text-clay-500" />
              {remaining > 0 ? (
                <span>
                  Add <strong className="font-medium">{formatPrice(remaining)}</strong> for
                  free standard delivery
                </span>
              ) : (
                <span>Free standard delivery unlocked</span>
              )}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-sand-300">
              <div
                className="h-full rounded-full bg-clay-500 transition-[width] duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand-200 text-clay-500">
                <TruckIcon className="h-7 w-7" />
              </div>
              <div>
                <p className="font-display text-lg">Your bag is empty</p>
                <p className="mt-1 text-sm text-ink-muted">
                  Every Zenvocraft piece is made in small batches. Start with a
                  collection.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeCart}
                className="rounded-full bg-espresso px-6 py-3 text-xs uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
              >
                Browse the shop
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-sand-200">
              {items.map((item) => {
                const key = lineKey(item);
                return (
                  <li key={key} className="flex gap-4 py-5 animate-fade-in">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-sand-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCart}
                            className="font-display text-[15px] leading-snug hover:text-clay-600"
                          >
                            {item.name}
                          </Link>
                          {item.variant && (
                            <p className="mt-0.5 truncate text-xs text-ink-muted">
                              {item.variant}
                            </p>
                          )}
                        </div>
                        <p className="whitespace-nowrap text-sm font-medium">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="inline-flex items-center rounded-full border border-sand-300 bg-sand-100">
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, item.quantity - 1)}
                            className="px-2.5 py-1.5 text-ink-soft transition hover:text-clay-600"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, item.quantity + 1)}
                            className="px-2.5 py-1.5 text-ink-soft transition hover:text-clay-600"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(key)}
                          className="text-xs uppercase tracking-widest-xs text-ink-muted underline-offset-4 transition hover:text-clay-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-sand-200 bg-sand-100 px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Subtotal</span>
              <span className="font-display text-lg">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Taxes and delivery calculated at checkout.
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-clay-600 px-6 py-3.5 text-xs uppercase tracking-widest-xs text-sand-50 transition hover:bg-espresso"
            >
              <LockIcon className="h-4 w-4" />
              Secure checkout
            </Link>
            <button
              type="button"
              onClick={closeCart}
              className="mt-3 w-full text-center text-xs uppercase tracking-widest-xs text-ink-muted transition hover:text-ink"
            >
              Continue shopping
            </button>
          </footer>
        )}
      </aside>
    </div>
  );
}
