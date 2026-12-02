import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/Stars";
import { img } from "@/lib/catalog-data";
import {
  getCollections,
  getProducts,
  getSpotlightReviews,
  getStoreStats,
} from "@/lib/queries";
import { formatPrice, relativeDate } from "@/lib/format";
import { ChevronRightIcon, LeafIcon, ShieldIcon, TruckIcon, LockIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

const ROOM_TILES = [
  { label: "Living Room", href: "/shop?room=Living+Room", image: img(18470969, "portrait") },
  { label: "Bedroom", href: "/shop?room=Bedroom", image: img(28536693, "portrait") },
  { label: "Dining Room", href: "/shop?room=Dining+Room", image: img(33326578, "portrait") },
  { label: "Nursery & Kids", href: "/shop?room=Nursery+%26+Kids", image: img(3661200, "portrait") },
  { label: "Entryway", href: "/shop?room=Entryway", image: img(13865079, "portrait") },
  { label: "Home Office", href: "/shop?room=Home+Office", image: img(27459712, "portrait") },
];

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Small parcels ship in 2–3 days. Larger furniture is made to order and delivered by our two-person team in 2–4 weeks, scheduled around you.",
  },
  {
    q: "What if it doesn't work in the room?",
    a: "Every order includes a 100-night home trial. If a piece isn't right, we collect it and refund you in full — no restocking fee.",
  },
  {
    q: "Are the finishes safe for children?",
    a: "Yes. All timber is finished with water-based, food-safe oils and every textile carries OEKO-TEX certification.",
  },
  {
    q: "Do you repair or refinish older pieces?",
    a: "Always. Send us photos after five years and our workshop will re-oil, reupholster or re-glaze at cost. We would rather repair than replace.",
  },
];

export default async function HomePage() {
  const [collections, featured, bestsellers, newArrivals, spotlight, stats] =
    await Promise.all([
      getCollections(),
      getProducts({ limit: 4, sort: "featured" }),
      getProducts({ limit: 8, sort: "rating" }),
      getProducts({ limit: 3, onlyNew: true }),
      getSpotlightReviews(3),
      getStoreStats(),
    ]);

  const hero = featured[0];

  return (
    <div className="overflow-hidden">
      {/* ————————————————— HERO ————————————————— */}
      <section className="relative">
        <div className="relative min-h-[86vh] w-full overflow-hidden bg-espresso">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img(15867424, "wide", "png")}
            alt="A calm, sunlit living room styled with Zenvocraft furniture"
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-[0.92]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/45 to-transparent" />
          <div className="relative mx-auto flex min-h-[86vh] max-w-[1400px] flex-col justify-center px-5 py-24 sm:px-8">
            <div className="max-w-2xl text-sand-100">
              <p className="animate-fade-up text-[11px] uppercase tracking-widest-xs text-clay-300">
                Small-batch interiors · Est. 2016
              </p>
              <h1
                className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.2rem)] font-light leading-[0.98] animate-fade-up"
                style={{ animationDelay: "80ms" }}
              >
                Rooms that hold
                <span className="block italic text-clay-300">a whole life.</span>
              </h1>
              <p
                className="mt-7 max-w-xl text-[15px] leading-relaxed text-sand-200/90 animate-fade-up sm:text-base"
                style={{ animationDelay: "160ms" }}
              >
                Solid-oak tables, hand-thrown ceramics, linen that softens for a decade.
                Zenvocraft makes furniture for first flats, growing families and homes
                that have seen everything — in finishes that suit every age.
              </p>
              <div
                className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up"
                style={{ animationDelay: "240ms" }}
              >
                <Link
                  href="/shop"
                  className="group inline-flex items-center gap-2 rounded-full bg-sand-100 px-7 py-4 text-[11px] uppercase tracking-widest-xs text-espresso transition hover:bg-clay-500 hover:text-sand-50"
                >
                  Shop the collection
                  <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/collections/warm-minimal"
                  className="rounded-full border border-sand-100/40 px-7 py-4 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:border-clay-300 hover:text-clay-300"
                >
                  Warm Minimal
                </Link>
              </div>
              <div
                className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-sand-200/80 animate-fade-up"
                style={{ animationDelay: "320ms" }}
              >
                <span className="flex items-center gap-2">
                  <Stars rating={stats.avgRating} size="xs" />
                  {stats.avgRating} from {stats.reviewCount} reviews
                </span>
                <span>{stats.productCount} pieces in stock</span>
                <span>Free delivery over $500</span>
              </div>
            </div>

            {hero && (
              <Link
                href={`/products/${hero.slug}`}
                className="absolute bottom-10 right-8 hidden w-[290px] animate-fade-up rounded-2xl border border-sand-100/20 bg-sand-50/95 p-4 shadow-2xl backdrop-blur transition hover:-translate-y-1 lg:block"
                style={{ animationDelay: "420ms" }}
              >
                <div className="flex gap-4">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-sand-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hero.images[0]}
                      alt={hero.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest-xs text-clay-600">
                      Most loved this month
                    </p>
                    <p className="mt-1 font-display text-[15px] leading-tight text-espresso">
                      {hero.name}
                    </p>
                    <p className="mt-1 text-sm font-medium">{formatPrice(hero.price)}</p>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ————————————————— TRUST BAR ————————————————— */}
      <section className="border-y border-sand-200 bg-sand-100">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-6 px-5 py-8 sm:px-8 lg:grid-cols-4">
          {[
            { icon: TruckIcon, title: "White-glove delivery", copy: "Two-person team, in-room placement" },
            { icon: ShieldIcon, title: "5-year warranty", copy: "On every frame, joint and glaze" },
            { icon: LeafIcon, title: "Materials we can name", copy: "FSC timber, OEKO-TEX textiles" },
            { icon: LockIcon, title: "100-night trial", copy: "Live with it, then decide" },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand-200 text-clay-600">
                  <item.icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-espresso">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{item.copy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————————————————— COLLECTIONS ————————————————— */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                Six collections
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-light leading-tight">
                Start with a feeling,
                <span className="italic text-clay-600"> not a category</span>
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:text-clay-600"
            >
              View all products
              <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <Reveal key={collection.slug} delay={index * 70}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group relative block h-[340px] overflow-hidden rounded-2xl bg-espresso"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={collection.imageUrl}
                  alt={collection.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-sand-100">
                  <p
                    className="text-[10px] uppercase tracking-widest-xs"
                    style={{ color: collection.accent }}
                  >
                    Collection {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-2xl">{collection.name}</h3>
                  <p className="mt-1 text-[13px] text-sand-200/85">{collection.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-clay-300">
                    Explore
                    <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————————————————— FEATURED PRODUCTS ————————————————— */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                  The studio&apos;s favourites
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight">
                  Pieces our team keeps coming back to
                </h2>
              </div>
              <Link
                href="/shop?sort=featured"
                className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:text-clay-600"
              >
                Shop featured
                <ChevronRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, index) => (
              <Reveal key={product.slug} delay={index * 90}>
                <ProductCard product={product} priority={index < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— CRAFT STORY ————————————————— */}
      <section id="craft" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img(9858440, "portrait")}
                  alt="Hands shaping a ceramic vase in the studio"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 hidden w-52 overflow-hidden rounded-xl border-4 border-sand-50 shadow-xl sm:block animate-float">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img(7466411, "square")}
                  alt="Oak grain detail"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                Our craft
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-light leading-tight">
                Twelve workshops. One standard.
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">
                We work with a ceramics studio in Porto, a weaving co-op in Java, an oak
                mill in Galicia and a linen house in Lithuania. Every partner is visited
                at least twice a year, because the only way to know a workshop is to
                stand in it.
              </p>
              <ul className="mt-8 space-y-5">
                {[
                  {
                    title: "Made in batches, never in bulk",
                    copy: "Runs of 40–200 pieces so quality stays inspectable and nothing ends up in a landfill.",
                  },
                  {
                    title: "Repairable by design",
                    copy: "Standard fixings, replaceable covers, re-oilable timber. We stock parts for a decade.",
                  },
                  {
                    title: "Priced without the middle",
                    copy: "We ship direct from the workshop floor, so you pay for the object, not the showroom.",
                  },
                ].map((item, index) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sand-200 font-display text-[13px] text-clay-600">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-display text-[17px]">{item.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">
                        {item.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/shop?sort=rating"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-4 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
              >
                See the highest rated
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ————————————————— BESTSELLERS RAIL ————————————————— */}
      <section id="materials" className="bg-sand-100 py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                  Top rated by customers
                </p>
                <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight">
                  Bestsellers, in every age group
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="hide-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
            {bestsellers.map((product) => (
              <div
                key={product.slug}
                className="w-[74%] shrink-0 snap-start sm:w-[46%] lg:w-[23.5%]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— SHOP BY ROOM ————————————————— */}
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
              Shop by room
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight">
              Everything for the room you&apos;re in right now
            </h2>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {ROOM_TILES.map((tile, index) => (
            <Reveal key={tile.label} delay={index * 60}>
              <Link
                href={tile.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-sand-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.image}
                  alt={tile.label}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-[12px] uppercase tracking-widest-xs text-sand-100">
                  {tile.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————————————————— NEW IN ————————————————— */}
      <section className="bg-espresso py-20 text-sand-100">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-300">
                Just landed
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-light leading-tight">
                Three new batches, straight off the bench
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-sand-200/80">
                Our new-arrivals shelf is updated the day a delivery reaches the studio.
                When a batch sells through, it&apos;s gone until the next kiln or loom run.
              </p>
              <Link
                href="/shop?sort=newest"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-sand-100/30 px-7 py-4 text-[11px] uppercase tracking-widest-xs transition hover:border-clay-300 hover:text-clay-300"
              >
                Shop new arrivals
                <ChevronRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {newArrivals.map((product, index) => (
              <Reveal key={product.slug} delay={index * 90}>
                <Link href={`/products/${product.slug}`} className="group block">
                  <div className="overflow-hidden rounded-xl bg-sand-200/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 font-display text-[17px]">{product.name}</p>
                  <p className="mt-1 text-sm text-sand-200/70">{formatPrice(product.price)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ————————————————— REVIEWS ————————————————— */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                {stats.reviewCount} verified reviews
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight">
                What people say once it&apos;s home
              </h2>
            </div>
            <span className="flex items-center gap-2 text-sm text-ink-soft">
              <Stars rating={stats.avgRating} size="md" />
              {stats.avgRating} average
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {spotlight.map((review, index) => (
            <Reveal key={review.id} delay={index * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-sand-200 bg-sand-100 p-7">
                <Stars rating={review.rating} />
                <blockquote className="mt-4 flex-1 font-display text-[19px] leading-snug text-espresso">
                  “{review.title}”
                </blockquote>
                <p className="mt-3 line-clamp-4 text-[13px] leading-relaxed text-ink-muted">
                  {review.body}
                </p>
                <figcaption className="mt-6 border-t border-sand-300 pt-4 text-xs text-ink-muted">
                  <span className="font-medium text-ink-soft">{review.author}</span> ·{" "}
                  {review.location}
                  <Link
                    href={`/products/${review.productSlug}`}
                    className="mt-1 block text-clay-600 hover:underline"
                  >
                    {review.productName}
                  </Link>
                  <span className="mt-1 block">{relativeDate(new Date())}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ————————————————— FAQ ————————————————— */}
      <section id="faq" className="border-t border-sand-200 bg-sand-100 py-20">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div>
              <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">
                Good to know
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-light leading-tight">
                Delivery, returns and repairs
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                Still unsure? Email{" "}
                <a href="mailto:studio@zenvocraft.com" className="text-clay-600 underline-offset-4 hover:underline">
                  studio@zenvocraft.com
                </a>{" "}
                and a human will reply within a day.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="divide-y divide-sand-300 border-y border-sand-300">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-[18px] marker:content-none">
                    {faq.q}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-sand-300 text-ink-soft transition group-open:rotate-45 group-open:border-clay-500 group-open:text-clay-600">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-muted">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
