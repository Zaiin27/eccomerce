import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products, reviews } from "@/db/schema";
import { ensureCatalog } from "@/lib/queries";

export async function POST(request: Request) {
  try {
    await ensureCatalog();
    const payload = (await request.json()) as {
      productSlug?: string;
      author?: string;
      location?: string;
      rating?: number;
      title?: string;
      body?: string;
    };

    const productSlug = payload.productSlug?.trim();
    const author = payload.author?.trim();
    const title = payload.title?.trim();
    const body = payload.body?.trim();
    const rating = Math.round(Number(payload.rating));

    if (!productSlug || !author || !title || !body) {
      return NextResponse.json(
        { error: "Name, headline and review are all required." },
        { status: 400 },
      );
    }
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Choose a rating from 1 to 5." }, { status: 400 });
    }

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
        location: payload.location?.trim() ?? "",
        rating,
        title,
        body,
        verified: false,
      })
      .returning();

    return NextResponse.json({ review: created }, { status: 201 });
  } catch (error) {
    console.error("review failed", error);
    return NextResponse.json(
      { error: "We could not post that review. Please try again." },
      { status: 500 },
    );
  }
}
