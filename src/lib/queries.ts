import { and, asc, desc, eq, gte, ilike, inArray, lte, or, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  collections,
  orderItems,
  orders,
  products,
  reviews,
  type Collection,
  type Order,
  type OrderItem,
  type OptionGroup,
  type Product,
  type Review,
} from "@/db/schema";
import { seedDatabase } from "@/db/seed";

export type ProductWithRating = Product & {
  ratingAverage: number;
  ratingCount: number;
};

export type SortKey =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "name";

let seedPromise: Promise<unknown> | null = null;

/** Seeds the demo catalog once per server process if the tables are empty. */
export async function ensureCatalog() {
  if (!seedPromise) {
    seedPromise = seedDatabase().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  await seedPromise;
}

async function ratingMap(slugs: string[]) {
  if (slugs.length === 0) return new Map<string, { avg: number; count: number }>();
  const rows = await db
    .select({
      slug: reviews.productSlug,
      avg: sql<number>`avg(${reviews.rating})::float`,
      count: sql<number>`count(*)::int`,
    })
    .from(reviews)
    .where(inArray(reviews.productSlug, slugs))
    .groupBy(reviews.productSlug);
  return new Map(
    rows.map((row) => [row.slug, { avg: Number(row.avg) || 0, count: row.count }]),
  );
}

function attachRatings(
  rows: Product[],
  ratings: Map<string, { avg: number; count: number }>,
): ProductWithRating[] {
  return rows.map((row) => {
    const found = ratings.get(row.slug);
    return {
      ...row,
      ratingAverage: found ? Math.round(found.avg * 10) / 10 : 0,
      ratingCount: found?.count ?? 0,
    };
  });
}

export async function getCollections(): Promise<Collection[]> {
  await ensureCatalog();
  return db.select().from(collections).orderBy(asc(collections.sortOrder));
}

export async function getCollection(slug: string): Promise<Collection | null> {
  await ensureCatalog();
  const [row] = await db
    .select()
    .from(collections)
    .where(eq(collections.slug, slug))
    .limit(1);
  return row ?? null;
}

export type ProductQuery = {
  collections?: string[];
  categories?: string[];
  rooms?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: SortKey;
  onlyBestsellers?: boolean;
  onlyNew?: boolean;
  limit?: number;
  excludeSlug?: string;
};

export async function getProducts(query: ProductQuery = {}): Promise<ProductWithRating[]> {
  await ensureCatalog();

  const conditions = [];
  if (query.collections?.length) {
    conditions.push(inArray(products.collectionSlug, query.collections));
  }
  if (query.categories?.length) {
    conditions.push(inArray(products.category, query.categories));
  }
  if (query.rooms?.length) {
    conditions.push(inArray(products.room, query.rooms));
  }
  if (query.minPrice !== undefined) {
    conditions.push(gte(products.price, Math.round(query.minPrice)));
  }
  if (query.maxPrice !== undefined) {
    conditions.push(lte(products.price, Math.round(query.maxPrice)));
  }
  if (query.search) {
    const term = `%${query.search.trim()}%`;
    conditions.push(
      or(
        ilike(products.name, term),
        ilike(products.tagline, term),
        ilike(products.description, term),
        ilike(products.category, term),
        ilike(products.room, term),
      ),
    );
  }
  if (query.onlyBestsellers) conditions.push(eq(products.isBestseller, true));
  if (query.onlyNew) conditions.push(eq(products.isNew, true));
  if (query.excludeSlug) conditions.push(sql`${products.slug} <> ${query.excludeSlug}`);

  const rows = await db
    .select()
    .from(products)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(products.isFeatured), asc(products.id));

  const ratings = await ratingMap(rows.map((row) => row.slug));
  let result = attachRatings(rows, ratings);

  if (query.colors?.length) {
    const wanted = query.colors.map((c) => c.toLowerCase());
    result = result.filter((product) =>
      product.colors.some((color) =>
        wanted.some(
          (wantedColor) =>
            color.toLowerCase().includes(wantedColor) ||
            wantedColor.includes(color.toLowerCase()),
        ),
      ),
    );
  }

  switch (query.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort(
        (a, b) => b.ratingAverage - a.ratingAverage || b.ratingCount - a.ratingCount,
      );
      break;
    case "newest":
      result.sort(
        (a, b) =>
          Number(b.isNew) - Number(a.isNew) ||
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
    case "name":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      result.sort(
        (a, b) =>
          Number(b.isFeatured) - Number(a.isFeatured) ||
          Number(b.isBestseller) - Number(a.isBestseller) ||
          a.id - b.id,
      );
  }

  return query.limit ? result.slice(0, query.limit) : result;
}

export async function getProductBySlug(slug: string) {
  await ensureCatalog();
  const [row] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  if (!row) return null;
  const ratings = await ratingMap([row.slug]);
  const [withRating] = attachRatings([row], ratings);
  const collection = await getCollection(row.collectionSlug);
  const productReviews = await getProductReviews(slug);
  return {
    product: withRating,
    collection,
    reviews: productReviews,
  };
}

export async function getProductReviews(slug: string): Promise<Review[]> {
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.productSlug, slug))
    .orderBy(desc(reviews.createdAt), desc(reviews.id));
}

export async function getRelatedProducts(
  product: Product,
  limit = 4,
): Promise<ProductWithRating[]> {
  const sameCollection = await getProducts({
    collections: [product.collectionSlug],
    excludeSlug: product.slug,
    limit,
  });
  if (sameCollection.length >= limit) return sameCollection;
  const filler = await getProducts({ limit: limit + 4 });
  const seen = new Set([product.slug, ...sameCollection.map((p) => p.slug)]);
  for (const candidate of filler) {
    if (sameCollection.length >= limit) break;
    if (seen.has(candidate.slug)) continue;
    sameCollection.push(candidate);
    seen.add(candidate.slug);
  }
  return sameCollection.slice(0, limit);
}

export async function getFacets() {
  await ensureCatalog();
  const rows = await db
    .select({
      category: products.category,
      room: products.room,
      colors: products.colors,
      price: products.price,
    })
    .from(products);

  const categories = new Map<string, number>();
  const rooms = new Map<string, number>();
  const colors = new Map<string, number>();
  let maxPrice = 0;

  for (const row of rows) {
    categories.set(row.category, (categories.get(row.category) ?? 0) + 1);
    rooms.set(row.room, (rooms.get(row.room) ?? 0) + 1);
    for (const color of row.colors ?? []) {
      colors.set(color, (colors.get(color) ?? 0) + 1);
    }
    maxPrice = Math.max(maxPrice, row.price);
  }

  const toList = (map: Map<string, number>) =>
    [...map.entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));

  return {
    categories: toList(categories),
    rooms: toList(rooms),
    colors: toList(colors),
    maxPrice,
  };
}

export async function getSpotlightReviews(limit = 3) {
  await ensureCatalog();
  return db
    .select({
      id: reviews.id,
      author: reviews.author,
      location: reviews.location,
      rating: reviews.rating,
      title: reviews.title,
      body: reviews.body,
      productName: products.name,
      productSlug: products.slug,
    })
    .from(reviews)
    .innerJoin(products, eq(products.slug, reviews.productSlug))
    .where(gte(reviews.rating, 5))
    .orderBy(desc(reviews.id))
    .limit(limit);
}

export async function getStoreStats() {
  await ensureCatalog();
  const [row] = await db
    .select({
      productCount: sql<number>`count(distinct ${products.id})::int`,
      reviewCount: sql<number>`count(${reviews.id})::int`,
      avgRating: sql<number>`coalesce(avg(${reviews.rating}), 5)::float`,
    })
    .from(products)
    .leftJoin(reviews, eq(reviews.productSlug, products.slug));
  return {
    productCount: row?.productCount ?? 0,
    reviewCount: row?.reviewCount ?? 0,
    avgRating: Math.round((row?.avgRating ?? 5) * 10) / 10,
  };
}

export async function getOrderByNumber(
  orderNumber: string,
): Promise<{ order: Order; items: OrderItem[] } | null> {
  const [order] = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, orderNumber))
    .limit(1);
  if (!order) return null;
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderNumber, orderNumber));
  return { order, items };
}

export function productOptionLabel(options: OptionGroup[]) {
  return options.map((group) => `${group.label}: ${group.choices[0]?.name ?? ""}`).join(", ");
}
