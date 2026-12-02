import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductPurchase } from "@/components/ProductPurchase";
import { ProductCard } from "@/components/ProductCard";
import { ReviewForm } from "@/components/ReviewForm";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/Stars";
import { getProductBySlug, getRelatedProducts } from "@/lib/queries";
import { relativeDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductBySlug(slug);
  if (!data) return { title: "Product not found" };
  return {
    title: `${data.product.name} — ${data.product.tagline}`,
    description: data.product.description.slice(0, 155),
    openGraph: { images: [{ url: data.product.images[0] }] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getProductBySlug(slug);
  if (!data) notFound();

  const { product, collection, reviews } = data;
  const related = await getRelatedProducts(product, 4);

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((review) => review.rating === star).length;
    return { star, count, pct: reviews.length ? (count / reviews.length) * 100 : 0 };
  });

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-8 sm:px-8">
      <nav className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest-xs text-ink-muted">
        <Link href="/" className="transition hover:text-clay-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="transition hover:text-clay-600">
          Shop
        </Link>
        {collection && (
          <>
            <span>/</span>
            <Link
              href={`/collections/${collection.slug}`}
              className="transition hover:text-clay-600"
            >
              {collection.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-ink-soft">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <ProductGallery images={product.images} name={product.name} badge={product.badge} />

        <div>
          {collection && (
            <Link
              href={`/collections/${collection.slug}`}
              className="text-[11px] uppercase tracking-widest-xs text-clay-600 transition hover:text-espresso"
            >
              {collection.name}
            </Link>
          )}
          <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-[1.05]">
            {product.name}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{product.tagline}</p>

          <div className="mt-5 flex items-center gap-3 text-[13px] text-ink-muted">
            <Stars rating={product.ratingAverage} size="sm" />
            <a href="#reviews" className="underline-offset-4 hover:text-clay-600 hover:underline">
              {product.ratingAverage.toFixed(1)} · {reviews.length} reviews
            </a>
            <span className="text-sand-400">|</span>
            <span>{product.category}</span>
          </div>

          <div className="mt-8">
            <ProductPurchase product={product} />
          </div>
        </div>
      </div>

      {/* Story + description */}
      <section className="mt-24 grid gap-12 border-t border-sand-200 pt-14 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div>
            <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
              Why we made it
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-tight">
              The story behind the {product.name.toLowerCase().replace(/,/g, "")}
            </h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="space-y-5 text-[15px] leading-relaxed text-ink-soft">
            <p>{product.description}</p>
            {product.story && (
              <p className="border-l-2 border-clay-300 pl-5 font-display text-[17px] italic text-espresso">
                {product.story}
              </p>
            )}
            <div className="grid gap-5 pt-2 sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
                  Room
                </p>
                <Link
                  href={`/shop?room=${encodeURIComponent(product.room)}`}
                  className="mt-1 block text-[15px] text-clay-600 hover:underline"
                >
                  {product.room}
                </Link>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest-xs text-ink-muted">
                  Category
                </p>
                <Link
                  href={`/shop?category=${encodeURIComponent(product.category)}`}
                  className="mt-1 block text-[15px] text-clay-600 hover:underline"
                >
                  {product.category}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mt-24 scroll-mt-32 border-t border-sand-200 pt-14">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                Verified reviews
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-tight">
                What {reviews.length} household{reviews.length === 1 ? "" : "s"} say
              </h2>

              <div className="mt-8 flex items-end gap-6">
                <div>
                  <p className="font-display text-5xl leading-none">
                    {product.ratingAverage.toFixed(1)}
                  </p>
                  <Stars rating={product.ratingAverage} size="md" className="mt-2" />
                  <p className="mt-2 text-xs text-ink-muted">
                    {Math.round(product.ratingAverage * 20)}% would recommend
                  </p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {distribution.map((row) => (
                    <div key={row.star} className="flex items-center gap-3">
                      <span className="w-8 text-[11px] text-ink-muted">{row.star}★</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand-200">
                        <div
                          className="h-full rounded-full bg-clay-500"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-6 text-right text-[11px] tabular-nums text-ink-muted">
                        {row.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <ReviewForm productSlug={product.slug} />
              </div>
            </div>

            <div>
              {reviews.length === 0 ? (
                <p className="text-sm text-ink-muted">
                  No reviews yet — be the first to tell us how it lives in your home.
                </p>
              ) : (
                <ul className="space-y-6">
                  {reviews.map((review) => (
                    <li
                      key={review.id}
                      className="rounded-2xl border border-sand-200 bg-sand-50 p-6 transition hover:border-sand-300"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sand-200 font-display text-sm text-clay-600">
                            {review.author.slice(0, 1)}
                          </span>
                          <div>
                            <p className="text-[14px] font-medium">{review.author}</p>
                            <p className="text-[11px] text-ink-muted">
                              {review.location}
                              {review.verified ? " · Verified buyer" : ""}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Stars rating={review.rating} size="xs" />
                          <p className="mt-1 text-[11px] text-ink-muted">
                            {relativeDate(review.createdAt)}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 font-display text-[19px] leading-snug">
                        {review.title}
                      </p>
                      <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                        {review.body}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-24 border-t border-sand-200 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                Pairs well with
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-tight">
                More from {collection?.name ?? "the studio"}
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:text-clay-600"
            >
              Shop everything
            </Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
