import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/CheckoutFlow";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Zenvocraft order — encrypted, simple, and human-supported.",
};

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
