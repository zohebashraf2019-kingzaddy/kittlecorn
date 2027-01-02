import type { Metadata } from "next";
import { checkoutMode } from "@/lib/server/checkout";
import { business } from "@/data/business";

export const metadata: Metadata = { title: "Terms", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <article className="container-kk max-w-3xl py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="section-title mt-2">Terms of Use</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-ink/80">
        <h2 className="font-display text-2xl font-black text-ink">Order inquiries</h2>
        <p>Submitting a request on this website is an inquiry, not a completed purchase. {business.name} will contact you to confirm availability, pricing, quantities, and pickup arrangements. Your order is pending until confirmed.</p>
        {checkoutMode() !== "request" && (
          <>
            <h2 className="font-display text-2xl font-black text-ink">Online checkout</h2>
            <p>Orders paid at checkout are charged in full by Square at the flat rate shown, with no sales tax added. {business.name} will contact you to confirm the pickup time and place. To change or cancel a paid order, call or text {business.phoneDisplay}.</p>
          </>
        )}
        <h2 className="font-display text-2xl font-black text-ink">Flavors, sizes & packaging</h2>
        <p>Product pictures are for illustration. Flavors, bag sizes, and packaging are subject to availability and owner confirmation.</p>
        <h2 className="font-display text-2xl font-black text-ink">Pricing & payment</h2>
        <p>Only confirmed prices are shown on this site. Items without a confirmed price are quoted upon request. For order requests, please wait for Kettle King to confirm your order and total before submitting payment. We will let you know how to pay when we confirm. Payments are not automatically recorded as paid.</p>
        <h2 className="font-display text-2xl font-black text-ink">Promotions</h2>
        <p>Promotions are valid for the dates shown and while supplies last, unless extended by the owner.</p>
        <h2 className="font-display text-2xl font-black text-ink">Allergens</h2>
        <p>Please contact us before ordering with any ingredient or allergen questions.</p>
        <h2 className="font-display text-2xl font-black text-ink">Fundraiser estimates</h2>
        <p>Calculator results are illustrations based on the numbers you enter and the flat 45% fundraiser share; actual pricing and results are confirmed directly with Kettle King.</p>
      </div>
    </article>
  );
}
