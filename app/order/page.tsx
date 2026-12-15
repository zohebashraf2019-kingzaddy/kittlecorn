import type { Metadata } from "next";
import { Suspense } from "react";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Send Your Order Request",
  description: "Send your Kettle King order inquiry — flavors, custom mixes, gift boxes, and bulk orders. Kettle King confirms availability, pricing, and pickup before payment.",
  alternates: { canonical: "/order" },
};

export default function OrderPage() {
  return (
    <div className="bg-cream">
      <div className="awning h-8" aria-hidden="true" />
      <div className="container-kk py-12 sm:py-16">
        <p className="eyebrow">Order Inquiry</p>
        <h1 className="section-title mt-2">
          Send Your <span className="text-royal">Royal Request</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">
          Review your bag, tell us how to reach you, and we&apos;ll confirm availability, pricing, and pickup. No payment is needed until Kettle King confirms your order.
        </p>
        <div className="mt-10">
          <Suspense fallback={<p className="text-ink/60">Loading your order…</p>}>
            <InquiryForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
