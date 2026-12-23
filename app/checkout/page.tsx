import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckoutForm } from "@/components/CheckoutForm";
import { CheckoutNotice } from "@/components/CheckoutNotice";
import { checkoutMode, squareIsLive } from "@/lib/server/checkout";
import { splitEvents } from "@/lib/events";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  const mode = checkoutMode();
  if (mode === "request") redirect("/order");
  const events = splitEvents().upcoming.map((e) => ({ id: e.id, name: e.name, venue: e.venue, start: e.start }));
  return (
    <div className="bg-cream">
      <div className="awning h-8" aria-hidden="true" />
      <div className="container-kk py-12 sm:py-16">
        <CheckoutNotice demo={mode === "demo"} sandbox={mode === "square" && !squareIsLive()} />
        <p className="eyebrow">Secure Checkout</p>
        <h1 className="section-title mt-2">
          Claim Your <span className="text-royal">Royal Bag</span>
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/70">Tell us who it&apos;s for and when you&apos;d like to pick it up, then pay securely with Square.</p>
        <div className="mt-10">
          <CheckoutForm events={events} />
        </div>
      </div>
    </div>
  );
}
