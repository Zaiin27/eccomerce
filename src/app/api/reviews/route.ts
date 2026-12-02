import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, reviews } from "@/db/schema";
import { checkRateLimit, isSameOrigin, readJsonBody } from "@/lib/api-security";
import { ensureCatalog } from "@/lib/queries";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : undefined;
}

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
    }

    const rateLimit = checkRateLimit(request, "reviews", 5, 60 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many reviews submitted. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
      );
    }

    const body = await readJsonBody<unknown>(request, 8_192);
    if (!body.ok) {
      return NextResponse.json({ error: body.error }, { status: body.status });
    }
    if (!isRecord(body.value)) {
      return NextResponse.json({ error: "Invalid review." }, { status: 400 });
    }

    const productSlug = cleanText(body.value.productSlug, 120);
    const author = cleanText(body.value.author, 80);
    const location = body.value.location === undefined
      ? ""
      : typeof body.value.location === "string" && body.value.location.trim().length <= 100
        ? body.value.location.trim()
        : undefined;
    const title = cleanText(body.value.title, 120);
    const reviewBody = cleanText(body.value.body, 2_000);
    const rating = body.value.rating;

    if (
      !productSlug ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(productSlug) ||
      !author ||
      location === undefined ||
      !title ||
      !reviewBody
    ) {
      return NextResponse.json(
        { error: "Check the name, headline, location and review length." },
        { status: 400 },
      );
    }
    if (!Number.isInteger(rating) || (rating as number) < 1 || (rating as number) > 5) {
      return NextResponse.json({ error: "Choose a rating from 1 to 5." }, { status: 400 });
    }

    await ensureCatalog();
    const [product] = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, productSlug))
      .limit(1);

    if (!product) {
      return NextResponse.json({ error: "Unknown product." }, { status: 404 });
    }

    const [created] = await db
      .insert(reviews)
      .values({
        productSlug,
        author,
        location,
        rating: rating as number,
        title,
        body: reviewBody,
        verified: false,
      })
      .returning();

    return NextResponse.json({ review: created }, { status: 201 });
  } catch (error) {
    console.error("review failed", error instanceof Error ? error.name : "unknown");
    return NextResponse.json(
      { error: "We could not post that review. Please try again." },
      { status: 500 },
    );
  }
}
