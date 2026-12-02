import { NextResponse } from "next/server";
import { getProducts, type SortKey } from "@/lib/queries";
import { checkRateLimit } from "@/lib/api-security";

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
    const rateLimit = checkRateLimit(request, "products", 120, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
      );
    }

    const url = new URL(request.url);
    const sortParam = url.searchParams.get("sort") ?? "featured";
    const sort = (
      SORT_KEYS.includes(sortParam as SortKey) ? sortParam : "featured"
    ) as SortKey;
    const search = url.searchParams.get("q") ?? undefined;
    const parsePrice = (key: string) => {
      const value = url.searchParams.get(key);
      if (value === null) return { valid: true as const, value: undefined };
      const price = Number(value);
      return {
        valid: Number.isFinite(price) && price >= 0 && price <= 2_000_000_000,
        value: price,
      };
    };
    const minPrice = parsePrice("min");
    const maxPrice = parsePrice("max");
    const rawLimit = url.searchParams.get("limit");
    const requestedLimit = rawLimit === null ? 100 : Number(rawLimit);
    const filters = ["collection", "category", "room", "color"].map((key) =>
      url.searchParams.getAll(key),
    );

    if (
      (search?.length ?? 0) > 120 ||
      !minPrice.valid ||
      !maxPrice.valid ||
      !Number.isInteger(requestedLimit) ||
      requestedLimit < 1 ||
      filters.some((values) => values.length > 20 || values.some((value) => value.length > 80))
    ) {
      return NextResponse.json({ error: "Invalid product query." }, { status: 400 });
    }

    const items = await getProducts({
      collections: filters[0],
      categories: filters[1],
      rooms: filters[2],
      colors: filters[3],
      search,
      maxPrice: maxPrice.value,
      minPrice: minPrice.value,
      limit: Math.min(requestedLimit, 100),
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
    console.error("products api failed", error instanceof Error ? error.name : "unknown");
    return NextResponse.json({ error: "Could not load products" }, { status: 500 });
  }
}
