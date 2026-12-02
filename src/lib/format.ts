export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function formatDate(value: Date | string) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    day: "numeric",
  }).format(date);
}

export function relativeDate(value: Date | string) {
  const date = typeof value === "string" ? new Date(value) : value;
  const days = Math.round((Date.now() - date.getTime()) / 86400000);
  if (days < 1) return "today";
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;
  const years = Math.round(months / 12);
  return `${years} year${years === 1 ? "" : "s"} ago`;
}

export const SHIPPING_OPTIONS = [
  {
    id: "standard",
    label: "Standard delivery",
    detail: "5–7 business days · white-glove not included",
    price: 0,
  },
  {
    id: "express",
    label: "Express delivery",
    detail: "2–3 business days · tracked door-to-door",
    price: 2900,
  },
  {
    id: "whiteglove",
    label: "White-glove delivery",
    detail: "Scheduled, in-room placement, packaging removed",
    price: 12900,
  },
] as const;

export const FREE_SHIPPING_THRESHOLD = 50000;
export const TAX_RATE = 0.0725;

export function computeTotals(subtotal: number, shippingMethod: string) {
  const option =
    SHIPPING_OPTIONS.find((o) => o.id === shippingMethod) ?? SHIPPING_OPTIONS[0];
  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD && option.id === "standard";
  const shipping = freeShipping ? 0 : option.price;
  const tax = Math.round(subtotal * TAX_RATE);
  return { shipping, tax, total: subtotal + shipping + tax, freeShipping };
}

export function generateOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `ZV-${stamp}${rand}`;
}
