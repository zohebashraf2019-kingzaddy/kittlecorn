import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckoutNotice } from "@/components/CheckoutNotice";
import { ClearBag } from "@/components/ClearBag";
import { DemoOrder } from "@/components/DemoOrder";
import { OrderReceipt } from "@/components/OrderReceipt";
import { business } from "@/data/business";
import { checkoutMode, getWebsiteOrder, isPaid, squareIsLive, type SquareOrder } from "@/lib/server/checkout";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CompletePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const mode = checkoutMode();
  if (mode === "request") redirect("/order");
  const { orderId } = await searchParams;

  let order: SquareOrder | null = null;
  if (mode === "square" && typeof orderId === "string") {
    try {
      order = await getWebsiteOrder(orderId);
    } catch (e) {
      console.error("[checkout complete]", e instanceof Error ? e.message : e);
    }
  }

  return (
    <div className="bg-cream">
      <div className="container-kk max-w-2xl py-16">
        <CheckoutNotice demo={mode === "demo"} sandbox={mode === "square" && !squareIsLive()} />
        {mode === "demo" ? (
          <DemoOrder step="done" />
        ) : order && isPaid(order) ? (
          <>
            <ClearBag />
            <OrderReceipt
              title="Thank you! Your order is in."
              note="Your payment went through."
              order={{
                reference: order.reference_id ?? order.id,
                totalCents: order.total_money?.amount ?? 0,
                pickupLabel: order.metadata?.pickup ?? "Local pickup",
                lines: (order.line_items ?? []).map((l) => ({ name: l.name ?? "Kettle corn", qty: Number(l.quantity), unitCents: (l.total_money?.amount ?? 0) / Number(l.quantity) })),
              }}
            />
          </>
        ) : (
          <div className="card p-8 text-center">
            <h1 className="font-display text-3xl font-black">We&apos;re still confirming your payment</h1>
            <p className="mt-3 text-ink/70">
              If you finished paying, Square will email your receipt. Please don&apos;t pay again. Call or text {business.phoneDisplay} and we&apos;ll check it for you.
            </p>
            <Link href="/" className="btn-royal mt-6">
              Back to Kettle King
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
