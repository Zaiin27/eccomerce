"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartProvider";
import { BagIcon, ChevronRightIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";

export type NavCollection = {
  slug: string;
  name: string;
  tagline: string;
  imageUrl?: string;
};

const ROOM_LINKS = [
  { label: "Living Room", href: "/shop?room=Living+Room" },
  { label: "Bedroom", href: "/shop?room=Bedroom" },
  { label: "Dining Room", href: "/shop?room=Dining+Room" },
  { label: "Nursery & Kids", href: "/shop?room=Nursery+%26+Kids" },
  { label: "Entryway", href: "/shop?room=Entryway" },
];

export function SiteHeader({ collections }: { collections: NavCollection[] }) {
  const pathname = usePathname();
  return <SiteHeaderContent key={pathname} collections={collections} />;
}

function SiteHeaderContent({ collections }: { collections: NavCollection[] }) {
  const { count, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const router = useRouter();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function openMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }

  function closeMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div className="overflow-hidden border-b border-espresso/10 bg-espresso text-sand-100">
        <div className="flex w-[200%] animate-marquee whitespace-nowrap py-2 text-[10px] uppercase tracking-widest-xs">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex w-1/2 justify-around">
              <span>Free standard delivery over $500</span>
              <span>Made in small batches by real workshops</span>
              <span>100-night home trial</span>
              <span>FSC-certified timber, OEKO-TEX textiles</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`relative border-b transition-all duration-500 ${
          scrolled
            ? "border-sand-200 bg-sand-50/90 backdrop-blur-xl"
            : "border-transparent bg-sand-50"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 rounded-full p-2 text-ink transition hover:bg-sand-200 lg:hidden"
              aria-label="Open menu"
            >
              <MenuIcon className="h-5 w-5" />
            </button>

            <nav className="hidden items-center gap-7 text-[12px] uppercase tracking-widest-xs text-ink-soft lg:flex">
              <Link href="/shop" className="relative py-2 transition hover:text-clay-600">
                Shop all
              </Link>
              <div onMouseEnter={openMega} onMouseLeave={closeMega}>
                <button
                  type="button"
                  className={`py-2 transition ${megaOpen ? "text-clay-600" : "hover:text-clay-600"}`}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                  aria-controls="collections-mega"
                  onClick={() => setMegaOpen((open) => !open)}
                  onFocus={openMega}
                >
                  Collections
                </button>
              </div>
              {ROOM_LINKS.slice(0, 2).map((link) => (
                <Link key={link.href} href={link.href} className="py-2 transition hover:text-clay-600">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 text-center"
            aria-label="Zenvocraft home"
          >
            <span className="font-display text-[22px] tracking-[0.18em] text-espresso sm:text-[24px]">
              ZENVOCRAFT
            </span>
            <span className="mt-0.5 block text-[8px] uppercase tracking-[0.4em] text-ink-muted">
              Interiors for every age
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setMegaOpen(false);
                setSearchOpen((v) => !v);
              }}
              className="rounded-full p-2.5 text-ink-soft transition hover:bg-sand-200 hover:text-ink"
              aria-label="Search products"
            >
              {searchOpen ? <CloseIcon className="h-5 w-5" /> : <SearchIcon className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={openCart}
              className="relative rounded-full p-2.5 text-ink-soft transition hover:bg-sand-200 hover:text-ink"
              aria-label={`Open bag, ${count} items`}
            >
              <BagIcon className="h-5 w-5" />
              {hydrated && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-clay-600 px-1 text-[10px] font-medium text-sand-50 animate-scale-in">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        <div
          id="collections-mega"
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
          className={`absolute inset-x-0 top-full z-40 hidden pt-3 lg:block ${
            megaOpen ? "" : "pointer-events-none"
          }`}
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div
            className={`w-full max-w-[860px] rounded-2xl border border-sand-200 bg-sand-50 p-5 shadow-[0_28px_70px_rgba(43,38,32,0.16)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              megaOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            }`}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
                Six collections
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-widest-xs text-clay-600 transition hover:text-espresso"
              >
                Shop all
                <ChevronRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2 xl:grid-cols-3">
              {collections.map((collection) => (
                <Link
                  key={collection.slug}
                  href={`/collections/${collection.slug}`}
                  className="group flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-sand-100"
                >
                  <span className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-sand-200">
                    {collection.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={collection.imageUrl}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[16px] leading-tight text-espresso group-hover:text-clay-600">
                      {collection.name}
                    </span>
                    <span className="mt-1 block text-[12px] leading-snug text-ink-muted">
                      {collection.tagline}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <Link
              href="/shop?sort=newest"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-espresso px-4 py-3 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
            >
              See what just landed
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>
          </div>
        </div>

        <div
          className={`overflow-hidden border-sand-200 transition-all duration-400 ${
            searchOpen ? "max-h-24 border-t opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSearchOpen(false);
              router.push(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
            }}
            className="mx-auto flex max-w-[1400px] items-center gap-3 px-5 py-4 sm:px-8"
          >
            <SearchIcon className="h-5 w-5 text-ink-muted" />
            <input
              autoFocus={searchOpen}
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search oak tables, linen bedding, ceramic vases…"
              className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink-muted"
            />
            <button
              type="submit"
              className="rounded-full bg-espresso px-5 py-2 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-espresso/40 transition-opacity duration-400 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute left-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-sand-50 px-6 py-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg tracking-[0.18em]">ZENVOCRAFT</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="rounded-full p-2 hover:bg-sand-200"
              aria-label="Close menu"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-1">
            <Link
              href="/shop"
              className="border-b border-sand-200 py-3 font-display text-2xl"
            >
              Shop all
            </Link>
            {ROOM_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-sand-200 py-3 text-[15px] text-ink-soft"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="mt-8 text-[11px] uppercase tracking-widest-xs text-ink-muted">
            Collections
          </p>
          <div className="mt-3 flex flex-col gap-1">
            {collections.map((collection) => (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="rounded-xl px-3 py-3 transition hover:bg-sand-100"
              >
                <p className="font-display text-[17px]">{collection.name}</p>
                <p className="text-xs text-ink-muted">{collection.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
