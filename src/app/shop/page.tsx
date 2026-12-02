import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { ShopControls } from "@/components/ShopControls";
import { COLLECTIONS } from "@/lib/catalog-data";
import { getCollections, getFacets, getProducts, type SortKey } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop all — furniture, ceramics, textiles & lighting",
  description:
    "Browse every Zenvocraft piece: solid-oak furniture, hand-thrown ceramics, linen bedding and sculptural lighting. Filter by room, colour and price.",
};

const SORT_KEYS: SortKey[] = [
  "featured",
  "newest",
  "price-asc",
  "price-desc",
  "rating",
  "name",
];

type SearchParams = Record<string, string | string[] | undefined>;

function asArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const sortParam = typeof params.sort === "string" ? params.sort : "featured";
  const sort = (SORT_KEYS.includes(sortParam as SortKey) ? sortParam : "featured") as SortKey;
  const search = typeof params.q === "string" ? params.q : undefined;
  const maxParam = typeof params.max === "string" ? Number(params.max) : undefined;

  const [collections, facets] = await Promise.all([getCollections(), getFacets()]);

  const [products, allProducts] = await Promise.all([
    getProducts({
      collections: asArray(params.collection),
      categories: asArray(params.category),
      rooms: asArray(params.room),
      colors: asArray(params.color),
      maxPrice: Number.isFinite(maxParam) ? maxParam : undefined,
      search,
      sort,
    }),
    getProducts({ sort: "featured" }),
  ]);

  const navCollections = collections.length
    ? collections.map((c) => ({ slug: c.slug, name: c.name, tagline: c.tagline }))
    : COLLECTIONS.map((c) => ({ slug: c.slug, name: c.name, tagline: c.tagline }));

  const activeCollection = asArray(params.collection)[0];
  const heading = activeCollection
    ? navCollections.find((c) => c.slug === activeCollection)?.name
    : null;

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-10 sm:px-8">
      <nav className="flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-ink-muted">
        <Link href="/" className="transition hover:text-clay-600">
          Home
        </Link>
        <span>/</span>
        <span className="text-ink-soft">{heading ?? "Shop all"}</span>
      </nav>

      <header className="mt-6 max-w-3xl">
        <h1 className="font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-light leading-[1.02]">
          {heading ? (
            heading
          ) : (
            <>
              The whole collection,
              <span className="italic text-clay-600"> made slowly</span>
            </>
          )}
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
          {heading
            ? navCollections.find((c) => c.slug === activeCollection)?.tagline
            : "Every piece we make, in one place. Filter by room, colour or budget — everything ships from a workshop we have stood inside."}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {navCollections.map((collection) => {
            const isActive = collection.slug === activeCollection;
            return (
              <Link
                key={collection.slug}
                href={
                  isActive
                    ? "/shop"
                    : `/shop?collection=${encodeURIComponent(collection.slug)}`
                }
                className={`rounded-full border px-4 py-1.5 text-[12px] transition ${
                  isActive
                    ? "border-espresso bg-espresso text-sand-100"
                    : "border-sand-300 text-ink-soft hover:border-sand-400 hover:text-ink"
                }`}
              >
                {collection.name}
              </Link>
            );
          })}
        </div>
      </header>

      <div className="mt-12">
        <ShopControls
          facets={facets}
          collections={navCollections}
          resultCount={products.length}
        >
          {products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-sand-300 px-8 py-20 text-center">
              <p className="font-display text-2xl">Nothing matches — yet</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                Try removing a colour or widening the price range. Our batches are small,
                so a filter can hide a whole collection.
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex rounded-full bg-espresso px-6 py-3 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
              >
                Reset filters
              </Link>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product, index) => (
                <Reveal key={product.slug} delay={Math.min(index * 60, 300)}>
                  <ProductCard product={product} priority={index < 3} />
                </Reveal>
              ))}
            </div>
          )}
        </ShopControls>
      </div>

      <section className="mt-24 rounded-3xl bg-sand-100 px-8 py-14 text-center">
        <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
          Not sure where to start
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-tight">
          {allProducts.length} pieces, six collections, one calm standard of making
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/shop?sort=rating"
            className="rounded-full bg-espresso px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
          >
            Highest rated first
          </Link>
          <Link
            href="/shop?sort=price-asc"
            className="rounded-full border border-sand-300 px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:border-clay-500 hover:text-clay-600"
          >
            Start under $100
          </Link>
          <Link
            href="/shop?collection=little-zen"
            className="rounded-full border border-sand-300 px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:border-clay-500 hover:text-clay-600"
          >
            Shop for kids
          </Link>
        </div>
      </section>
    </div>
  );
}
