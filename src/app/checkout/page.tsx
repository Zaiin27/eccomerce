import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/CheckoutFlow";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your Zenvocraft order. This demo does not collect card details or process payments.",
};

export default function CheckoutPage() {
  return <CheckoutFlow />;
}
