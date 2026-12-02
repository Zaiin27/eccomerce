import { NextResponse } from "next/server";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { orderItems, orders, products, type OptionGroup } from "@/db/schema";
import { computeTotals, generateOrderNumber } from "@/lib/format";
import { ensureCatalog } from "@/lib/queries";

type Payload = {
  customer?: {
    email?: string;
    fullName?: string;
    phone?: string;
    address1?: string;
    address2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    shippingMethod?: string;
    giftNote?: string;
  };
  items?: { slug?: string; quantity?: number; variant?: string }[];
  shippingMethod?: string;
  giftNote?: string;
  promo?: string | null;
};

function resolveUnitPrice(
  basePrice: number,
  options: OptionGroup[],
  variant?: string,
) {
  if (!variant) return basePrice;
  let total = basePrice;
  options.forEach((group) => {
    const match = group.choices.find((choice) => variant.includes(choice.name));
    if (match) total += match.priceDelta;
  });
  return total;
}

export async function POST(request: Request) {
  try {
    await ensureCatalog();
    const payload = (await request.json()) as Payload;
    const customer = payload.customer ?? {};
    const lines = payload.items ?? [];

    if (!customer.email || !customer.fullName) {
      return NextResponse.json(
        { error: "A name and email are required to place an order." },
        { status: 400 },
      );
    }
    if (!customer.address1 || !customer.city || !customer.postalCode) {
      return NextResponse.json(
        { error: "A full delivery address is required." },
        { status: 400 },
      );
    }
    const slugs = lines
      .map((line) => line.slug)
      .filter((slug): slug is string => Boolean(slug));
    if (slugs.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    const rows = await db.select().from(products).where(inArray(products.slug, slugs));
    const bySlug = new Map(rows.map((row) => [row.slug, row]));

    const resolved = lines
      .map((line) => {
        const product = line.slug ? bySlug.get(line.slug) : undefined;
        if (!product) return null;
        const quantity = Math.max(1, Math.min(99, Math.round(line.quantity ?? 1)));
        const unitPrice = resolveUnitPrice(product.price, product.options, line.variant);
        return {
          productSlug: product.slug,
          name: product.name,
          image: product.images[0] ?? "",
          variant: line.variant ?? "",
          unitPrice,
          quantity,
        };
      })
      .filter((line): line is NonNullable<typeof line> => line !== null);

    if (resolved.length === 0) {
      return NextResponse.json(
        { error: "None of those products are available right now." },
        { status: 400 },
      );
    }

    const subtotal = resolved.reduce(
      (sum, line) => sum + line.unitPrice * line.quantity,
      0,
    );
    const promo = (payload.promo ?? "").toUpperCase();
    const discount = promo === "ZEN10" ? Math.round(subtotal * 0.1) : 0;
    const shippingMethod = payload.shippingMethod ?? customer.shippingMethod ?? "standard";
    const totals = computeTotals(subtotal - discount, shippingMethod);

    const orderNumber = generateOrderNumber();

    await db.insert(orders).values({
      orderNumber,
      email: customer.email,
      fullName: customer.fullName,
      phone: customer.phone ?? "",
      address1: customer.address1,
      address2: customer.address2 ?? "",
      city: customer.city,
      state: customer.state ?? "",
      postalCode: customer.postalCode,
      country: customer.country ?? "United States",
      shippingMethod,
      giftNote: payload.giftNote ?? customer.giftNote ?? "",
      subtotal,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      status: "confirmed",
    });

    await db.insert(orderItems).values(
      resolved.map((line) => ({
        orderNumber,
        productSlug: line.productSlug,
        name: line.name,
        image: line.image,
        variant: line.variant,
        unitPrice: line.unitPrice,
        quantity: line.quantity,
      })),
    );

    return NextResponse.json({
      orderNumber,
      totals: { subtotal, discount, ...totals },
    });
  } catch (error) {
    console.error("checkout failed", error);
    return NextResponse.json(
      { error: "We could not place this order. Please try again." },
      { status: 500 },
    );
  }
}
