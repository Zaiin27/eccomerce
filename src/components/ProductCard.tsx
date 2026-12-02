import Link from "next/link";
import type { ProductWithRating } from "@/lib/queries";
import { formatPrice } from "@/lib/format";
import { swatchFor } from "@/lib/catalog-data";
import { Stars } from "./Stars";
import { QuickAdd } from "./QuickAdd";

export function ProductCard({
  product,
  priority = false,
}: {
  product: ProductWithRating;
  priority?: boolean;
}) {
  const onSale =
    product.compareAtPrice && product.compareAtPrice > product.price ? true : false;
  const discount = onSale
    ? Math.round((1 - product.price / (product.compareAtPrice ?? product.price)) * 100)
    : 0;

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block overflow-hidden rounded-xl bg-sand-200"
      >
        <div className="relative aspect-[4/5] w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:opacity-0"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[1] ?? product.images[0]}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100"
          />
        </div>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-espresso/90 px-3 py-1 text-[10px] uppercase tracking-widest-xs text-sand-100 backdrop-blur">
              {product.badge}
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-clay-500 px-3 py-1 text-[10px] uppercase tracking-widest-xs text-sand-50">
              New
            </span>
          )}
          {onSale && (
            <span className="rounded-full bg-sage-600 px-3 py-1 text-[10px] uppercase tracking-widest-xs text-sand-50">
              −{discount}%
            </span>
          )}
        </div>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 transition-all duration-500 ease-out lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <QuickAdd
            slug={product.slug}
            name={product.name}
            image={product.images[0]}
            price={product.price}
            variant={product.options[0]?.choices[0]?.name}
            className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-full bg-sand-50/95 px-4 py-2.5 text-[11px] uppercase tracking-widest-xs text-espresso shadow-lg backdrop-blur transition hover:bg-clay-500 hover:text-sand-50"
          />
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[17px] leading-snug">
            <Link href={`/products/${product.slug}`} className="hover:text-clay-600">
              {product.name}
            </Link>
          </h3>
          <div className="whitespace-nowrap text-right">
            <span className="text-[15px] font-medium">{formatPrice(product.price)}</span>
            {onSale && (
              <span className="ml-2 text-xs text-ink-muted line-through">
                {formatPrice(product.compareAtPrice ?? 0)}
              </span>
            )}
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-muted">
          {product.tagline}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          {product.ratingCount > 0 ? (
            <Link
              href={`/products/${product.slug}#reviews`}
              className="flex items-center gap-1.5 text-[11px] text-ink-muted hover:text-clay-600"
            >
              <Stars rating={product.ratingAverage} size="xs" />
              <span className="tabular-nums">
                {product.ratingAverage.toFixed(1)} ({product.ratingCount})
              </span>
            </Link>
          ) : (
            <span className="text-[11px] text-ink-muted">New in</span>
          )}
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                title={color}
                className="h-3 w-3 rounded-full ring-1 ring-inset ring-black/10"
                style={{ backgroundColor: swatchFor(color) }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
