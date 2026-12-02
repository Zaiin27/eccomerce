import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getCollections, getCollection, getProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return { title: "Collection not found" };
  return { title: `${collection.name} — ${collection.tagline}`, description: collection.description };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();

  const [products, allCollections] = await Promise.all([
    getProducts({ collections: [slug], sort: "featured" }),
    getCollections(),
  ]);

  return (
    <div>
      <section className="relative overflow-hidden bg-espresso">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={collection.imageUrl}
          alt={collection.name}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/50 to-espresso/20" />
        <div className="relative mx-auto max-w-[1400px] px-5 pb-20 pt-28 sm:px-8">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-sand-200/70">
            <Link href="/" className="hover:text-clay-300">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-clay-300">
              Shop
            </Link>
            <span>/</span>
            <span className="text-sand-100">{collection.name}</span>
          </nav>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-light leading-[1] text-sand-100 animate-fade-up">
            {collection.name}
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-sand-200/85 animate-fade-up">
            {collection.description}
          </p>
          <p className="mt-8 text-[11px] uppercase tracking-widest-xs text-clay-300">
            {products.length} piece{products.length === 1 ? "" : "s"} in this collection
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-14 sm:px-8">
        <div className="mb-10 flex flex-wrap gap-2">
          {allCollections.map((item) => (
            <Link
              key={item.slug}
              href={`/collections/${item.slug}`}
              className={`rounded-full border px-4 py-1.5 text-[12px] transition ${
                item.slug === collection.slug
                  ? "border-espresso bg-espresso text-sand-100"
                  : "border-sand-300 text-ink-soft hover:border-sand-400 hover:text-ink"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-sand-300 px-8 py-20 text-center text-ink-muted">
            This collection is being restocked. Try the full shop.
          </p>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 70}>
                <ProductCard product={product} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-20 flex flex-col items-center gap-5 rounded-3xl bg-sand-100 px-8 py-14 text-center">
          <h2 className="max-w-xl font-display text-[clamp(1.7rem,3vw,2.4rem)] font-light leading-tight">
            Want to see {collection.name.toLowerCase()} in a real room?
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Order up to three free fabric and timber samples. They arrive in a week with a
            note from the workshop.
          </p>
          <Link
            href="/shop"
            className="rounded-full bg-espresso px-7 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
          >
            Browse everything
          </Link>
        </div>
      </div>
    </div>
  );
}
