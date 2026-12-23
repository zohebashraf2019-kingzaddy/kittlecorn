import type { Metadata } from "next";
import { checkoutMode } from "@/lib/server/checkout";
import { business } from "@/data/business";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <article className="container-kk max-w-3xl py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="section-title mt-2">Privacy Policy</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-ink/80">
        <p>This website is operated by {business.name}. We respect your privacy and only collect what we need to respond to your requests.</p>
        <h2 className="font-display text-2xl font-black text-ink">What we collect</h2>
        <p>When you send an order, fundraiser, event, or contact request, we receive the details you enter — such as your name, phone number, email, city, requested products, and notes — so we can reply and fulfill your request.</p>
        <h2 className="font-display text-2xl font-black text-ink">Your bag</h2>
        <p>Items you add to your bag are saved in your own browser (local storage) so they survive a page refresh. They are not sent to us until you submit an inquiry. Clearing your browser data removes them.</p>
        <h2 className="font-display text-2xl font-black text-ink">How we use it</h2>
        <p>We use your information only to communicate about your request. We do not sell your information. Inquiry emails are delivered through a third-party email service provider.</p>
        <h2 className="font-display text-2xl font-black text-ink">Payments</h2>
        <p>
          {checkoutMode() !== "request" && "Online checkout payments are handled by Square on Square's own page. We send Square your name, phone number, email, order, and pickup details to process the order. "}
          For order requests, payment is made separately through Cash App after we confirm your order. We never ask for card numbers on this website.
        </p>
        <h2 className="font-display text-2xl font-black text-ink">Contact</h2>
        <p>Questions about privacy? Email {business.email} or call {business.phoneDisplay}.</p>
      </div>
    </article>
  );
}
