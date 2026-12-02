"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon, LeafIcon, ShieldIcon, TruckIcon } from "@/components/icons";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="mt-24 border-t border-sand-200 bg-espresso text-sand-200">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-2xl tracking-[0.16em] text-sand-100">
              ZENVOCRAFT
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand-300/80">
              Furniture, ceramics and textiles made in small batches by workshops we
              visit in person. Designed to be used daily, from a first flat to a family
              home.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-[11px] uppercase tracking-widest-xs text-sand-300/70">
              <span className="inline-flex items-center gap-2">
                <LeafIcon className="h-4 w-4" /> FSC timber
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldIcon className="h-4 w-4" /> 5-year warranty
              </span>
              <span className="inline-flex items-center gap-2">
                <TruckIcon className="h-4 w-4" /> 100-night trial
              </span>
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-widest-xs text-sand-300/60">
              Shop
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "All products", href: "/shop" },
                { label: "New arrivals", href: "/shop?sort=newest" },
                { label: "Bestsellers", href: "/shop?collection=warm-minimal" },
                { label: "Under $200", href: "/shop?max=20000" },
                { label: "Gift ideas", href: "/shop?collection=little-zen" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-clay-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-widest-xs text-sand-300/60">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Our craft", href: "/#craft" },
                { label: "Materials", href: "/#materials" },
                { label: "Reviews", href: "/shop?sort=rating" },
                { label: "Delivery & returns", href: "/#faq" },
                { label: "Contact studio", href: "mailto:studio@zenvocraft.com" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-clay-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-widest-xs text-sand-300/60">
              The slow letter
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sand-300/80">
              One email a month: new batches, studio visits and restocks. No noise.
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!email.includes("@")) return;
                setSent(true);
                setEmail("");
              }}
              className="mt-4"
            >
              <div className="flex items-center gap-2 border-b border-sand-300/40 pb-2 focus-within:border-clay-300">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@home.com"
                  className="w-full bg-transparent text-sm text-sand-100 outline-none placeholder:text-sand-300/40"
                />
                <button
                  type="submit"
                  className="whitespace-nowrap text-[11px] uppercase tracking-widest-xs text-clay-300 transition hover:text-sand-100"
                >
                  Join
                </button>
              </div>
            </form>
            {sent && (
              <p className="mt-3 flex items-center gap-2 text-xs text-sage-400 animate-fade-in">
                <CheckIcon className="h-4 w-4" /> Thank you — you&apos;re on the list.
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-sand-300/15 pt-6 text-xs text-sand-300/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zenvocraft Studio. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <span>Demo storefront — orders are simulated</span>
            <span>Privacy</span>
            <span>Terms</span>
            <span>Accessibility</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
