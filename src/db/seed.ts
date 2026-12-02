import "dotenv/config";
import { sql } from "drizzle-orm";
import { db } from "./index";
import { collections, products, reviews } from "./schema";
import { COLLECTIONS, PRODUCTS, REVIEW_POOL } from "../lib/catalog-data";

function buildReviews() {
  const rows: (typeof reviews.$inferInsert)[] = [];
  PRODUCTS.forEach((product, productIndex) => {
    const offset = (productIndex * 3) % REVIEW_POOL.length;
    const count = 3 + (productIndex % 3); // 3–5 reviews per product
    for (let i = 0; i < count; i += 1) {
      const template = REVIEW_POOL[(offset + i) % REVIEW_POOL.length];
      // Keep ratings realistic: mostly 5s and 4s with a rare 3.
      const ratingShift = (productIndex + i) % 9 === 0 ? -1 : 0;
      const created = new Date(
        Date.now() - ((productIndex * 7 + i * 11) % 240) * 24 * 60 * 60 * 1000,
      );
      rows.push({
        productSlug: product.slug,
        author: template.author,
        location: template.location,
        rating: Math.max(3, template.rating + ratingShift),
        title: template.title.replaceAll("{product}", product.name),
        body: template.body.replaceAll("{product}", product.name),
        verified: template.verified !== false,
        createdAt: created,
      });
    }
  });
  return rows;
}

export async function seedDatabase({ force = false }: { force?: boolean } = {}) {
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(products);

  if (count > 0 && !force) {
    return { seeded: false, products: count };
  }

  if (force) {
    await db.delete(reviews);
    await db.delete(products);
    await db.delete(collections);
  }

  await db
    .insert(collections)
    .values(COLLECTIONS.map((c) => ({ ...c })))
    .onConflictDoNothing();

  await db
    .insert(products)
    .values(
      PRODUCTS.map((p, index) => ({
        slug: p.slug,
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        story: p.story,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        collectionSlug: p.collectionSlug,
        category: p.category,
        room: p.room,
        colors: p.colors,
        materials: p.materials,
        dimensions: p.dimensions,
        care: p.care,
        images: p.images,
        badge: p.badge ?? null,
        isFeatured: p.isFeatured ?? false,
        isNew: p.isNew ?? false,
        isBestseller: p.isBestseller ?? false,
        inStock: p.inStock ?? true,
        stockCount: p.stockCount,
        options: p.options,
        createdAt: new Date(Date.now() - (PRODUCTS.length - index) * 86400000),
      })),
    )
    .onConflictDoNothing();

  const reviewRows = buildReviews();
  await db.insert(reviews).values(reviewRows);

  return { seeded: true, products: PRODUCTS.length, reviews: reviewRows.length };
}

const isDirectRun =
  typeof process !== "undefined" &&
  process.argv[1] &&
 /seed\.(js|ts)$/.test(process.argv[1]);

if (isDirectRun) {
  seedDatabase({ force: process.argv.includes("--force") })
    .then((result) => {
      console.log("Seed complete", result);
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seed failed", error);
      process.exit(1);
    });
}
