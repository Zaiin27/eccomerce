import { NextResponse } from "next/server";
import { getProducts, type SortKey } from "@/lib/queries";

const SORT_KEYS: SortKey[] = [
  "featured",
  "newest",
  "price-asc",
  "price-desc",
  "rating",
  "name",
];

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const sortParam = url.searchParams.get("sort") ?? "featured";
    const sort = (
      SORT_KEYS.includes(sortParam as SortKey) ? sortParam : "featured"
    ) as SortKey;

    const items = await getProducts({
      collections: url.searchParams.getAll("collection"),
      categories: url.searchParams.getAll("category"),
      rooms: url.searchParams.getAll("room"),
      colors: url.searchParams.getAll("color"),
      search: url.searchParams.get("q") ?? undefined,
      maxPrice: url.searchParams.get("max") ? Number(url.searchParams.get("max")) : undefined,
      minPrice: url.searchParams.get("min") ? Number(url.searchParams.get("min")) : undefined,
      limit: url.searchParams.get("limit") ? Number(url.searchParams.get("limit")) : undefined,
      sort,
    });

    return NextResponse.json({
      count: items.length,
      items: items.map((item) => ({
        slug: item.slug,
        name: item.name,
        tagline: item.tagline,
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        collection: item.collectionSlug,
        category: item.category,
        room: item.room,
        colors: item.colors,
        image: item.images[0] ?? null,
        ratingAverage: item.ratingAverage,
        ratingCount: item.ratingCount,
        inStock: item.inStock,
      })),
    });
  } catch (error) {
    console.error("products api failed", error);
    return NextResponse.json({ error: "Could not load products" }, { status: 500 });
  }
}
