import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { COLLECTIONS } from "@/lib/catalog-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Zenvocraft — Calm, considered interiors for every age",
    template: "%s · Zenvocraft",
  },
  description:
    "Small-batch furniture, ceramics, textiles and lighting for calm, considered homes. Free delivery over $500, 100-night home trial.",
  openGraph: {
    title: "Zenvocraft — Calm, considered interiors",
    description:
      "Small-batch furniture, ceramics, textiles and lighting made by workshops we visit in person.",
    type: "website",
  },
};

async function getNavCollections() {
  try {
    const { getCollections } = await import("@/lib/queries");
    const rows = await getCollections();
    if (rows.length) {
      return rows.map((row) => ({
        slug: row.slug,
        name: row.name,
        tagline: row.tagline,
        imageUrl: row.imageUrl,
      }));
    }
  } catch {
    // Fall back to static nav data if the database is unavailable.
  }
  return COLLECTIONS.map((collection) => ({
    slug: collection.slug,
    name: collection.name,
    tagline: collection.tagline,
    imageUrl: collection.imageUrl,
  }));
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const collections = await getNavCollections();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Inter:wght@300..600&display=swap"
        />
      </head>
      <body className="bg-sand-50 text-ink antialiased">
        <CartProvider>
          <SiteHeader collections={collections} />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
