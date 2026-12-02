import { NextResponse } from "next/server";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { computeTotals, SHIPPING_OPTIONS } from "@/lib/format";
import { checkRateLimit, isSameOrigin, readJsonBody } from "@/lib/api-security";
import { ensureCatalog } from "@/lib/queries";
import { generateOrderNumber } from "@/lib/order-number";
import { resolveUnitPrice } from "@/lib/checkout-pricing";

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(value: unknown, maxLength: number) {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : undefined;
}

function optionalText(value: unknown, maxLength: number) {
  if (value === undefined) return "";
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text.length <= maxLength ? text : undefined;
}

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: "Request origin is not allowed." }, { status: 403 });
    }

    const rateLimit = checkRateLimit(request, "checkout", 8, 10 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many checkout attempts. Please try again later." },
        { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
      );
    }

    const body = await readJsonBody<unknown>(request, 16_384);
    if (!body.ok) {
      return NextResponse.json({ error: body.error }, { status: body.status });
    }
    if (!isRecord(body.value)) {
      return NextResponse.json({ error: "Invalid order details." }, { status: 400 });
    }

    const payload = body.value;
    const customerInput = payload.customer;
    if (!isRecord(customerInput)) {
      return NextResponse.json({ error: "Invalid order details." }, { status: 400 });
    }

    const email = requiredText(customerInput.email, 254)?.toLowerCase();
    const fullName = requiredText(customerInput.fullName, 100);
    const address1 = requiredText(customerInput.address1, 200);
    const city = requiredText(customerInput.city, 100);
    const postalCode = requiredText(customerInput.postalCode, 32);
    const phone = optionalText(customerInput.phone, 40);
    const address2 = optionalText(customerInput.address2, 200);
    const state = optionalText(customerInput.state, 100);
    const countryInput = optionalText(customerInput.country, 80);
    const country = customerInput.country === undefined ? "United States" : countryInput;
    const giftNote = optionalText(payload.giftNote ?? customerInput.giftNote, 500);
    const shippingMethod = payload.shippingMethod ?? customerInput.shippingMethod ?? "standard";
    const promo = optionalText(payload.promo ?? "", 24)?.toUpperCase();

    if (
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !fullName ||
      !address1 ||
      !city ||
      !postalCode ||
      phone === undefined ||
      address2 === undefined ||
      state === undefined ||
      country === undefined ||
      giftNote === undefined ||
      promo === undefined
    ) {
      return NextResponse.json({ error: "Please check the order details." }, { status: 400 });
    }

    const allowedCountries = new Set([
      "United States",
      "Canada",
      "United Kingdom",
      "Germany",
      "Netherlands",
      "Australia",
    ]);
    if (
      !allowedCountries.has(country) ||
      typeof shippingMethod !== "string" ||
      !SHIPPING_OPTIONS.some((option) => option.id === shippingMethod)
    ) {
      return NextResponse.json({ error: "Choose a valid delivery option." }, { status: 400 });
    }

    if (
      !Array.isArray(payload.items) ||
      payload.items.length === 0 ||
      payload.items.length > 30
    ) {
      return NextResponse.json({ error: "Your bag is empty or invalid." }, { status: 400 });
    }

    const lines: { slug: string; quantity: number; variant?: string }[] = [];
    for (const item of payload.items) {
      if (!isRecord(item)) {
        return NextResponse.json({ error: "Invalid item in your bag." }, { status: 400 });
      }
      const slug = requiredText(item.slug, 120);
      const variant = optionalText(item.variant, 300);
      if (
        !slug ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
        variant === undefined ||
        !Number.isSafeInteger(item.quantity) ||
        (item.quantity as number) < 1 ||
        (item.quantity as number) > 99
      ) {
        return NextResponse.json({ error: "Invalid item in your bag." }, { status: 400 });
      }
      lines.push({ slug, quantity: item.quantity as number, variant: variant || undefined });
    }

    await ensureCatalog();

    const slugs = lines
      .map((line) => line.slug);
    const rows = await db.select().from(products).where(inArray(products.slug, [...new Set(slugs)]));
    const bySlug = new Map(rows.map((row) => [row.slug, row]));
    const requestedQuantities = new Map<string, number>();
    for (const line of lines) {
      requestedQuantities.set(
        line.slug,
        (requestedQuantities.get(line.slug) ?? 0) + line.quantity,
      );
    }

    const resolved: {
      productSlug: string;
      name: string;
      image: string;
      variant: string;
      unitPrice: number;
      quantity: number;
    }[] = [];
    for (const line of lines) {
      const product = bySlug.get(line.slug);
      if (!product) {
        return NextResponse.json({ error: "A product in your bag is unavailable." }, { status: 400 });
      }
      if (
        !product.inStock ||
        (requestedQuantities.get(product.slug) ?? 0) > product.stockCount
      ) {
        return NextResponse.json({ error: "An item in your bag is out of stock." }, { status: 409 });
      }
      const unitPrice = resolveUnitPrice(product.price, product.options, line.variant);
      if (unitPrice === null) {
        return NextResponse.json({ error: "Choose valid options for each item." }, { status: 400 });
      }
      resolved.push({
          productSlug: product.slug,
          name: product.name,
          image: product.images[0] ?? "",
          variant: line.variant ?? "",
          unitPrice,
          quantity: line.quantity,
      });
    }

    const subtotal = resolved.reduce(
      (sum, line) => sum + line.unitPrice * line.quantity,
      0,
    );
    if (!Number.isSafeInteger(subtotal) || subtotal > 2_000_000_000) {
      return NextResponse.json({ error: "Order total is outside the allowed range." }, { status: 400 });
    }
    const discount = promo === "ZEN10" ? Math.round(subtotal * 0.1) : 0;
    const totals = computeTotals(subtotal - discount, shippingMethod);

    const orderNumber = generateOrderNumber();

    await db.transaction(async (tx) => {
      await tx.insert(orders).values({
        orderNumber,
        email,
        fullName,
        phone,
        address1,
        address2,
        city,
        state,
        postalCode,
        country,
        shippingMethod,
        giftNote,
        subtotal,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
        status: "confirmed",
      });

      await tx.insert(orderItems).values(
        resolved.map((line) => ({ orderNumber, ...line })),
      );
    });

    return NextResponse.json({
      orderNumber,
      totals: { subtotal, discount, ...totals },
    });
  } catch (error) {
    console.error("checkout failed", error instanceof Error ? error.name : "unknown");
    return NextResponse.json(
      { error: "We could not place this order. Please try again." },
      { status: 500 },
    );
  }
}
