import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckoutNotice } from "@/components/CheckoutNotice";
import { DemoOrder } from "@/components/DemoOrder";
import { checkoutMode } from "@/lib/server/checkout";

export const metadata: Metadata = { title: "Demo payment", robots: { index: false } };
export const dynamic = "force-dynamic";

export default function DemoPaymentPage() {
  if (checkoutMode() !== "demo") redirect("/checkout");
  return (
    <div className="bg-cream">
      <div className="container-kk max-w-2xl py-16">
        <CheckoutNotice demo sandbox={false} />
        <DemoOrder step="pay" />
      </div>
    </div>
  );
}
