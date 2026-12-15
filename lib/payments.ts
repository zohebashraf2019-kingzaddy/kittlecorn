import { business } from "@/data/business";

/**
 * PAYMENT PROVIDERS
 * ------------------------------------------------------------------
 * Today Kettle King confirms every order personally, then the customer
 * pays with Cash App. Payments are NEVER marked as paid automatically.
 *
 * To add Stripe, Square, Apple Pay or Google Pay later:
 *   1. Add a provider below with `kind: "checkout"` and `enabled: true`.
 *   2. Create a server route (e.g. /app/api/checkout/stripe/route.ts) that
 *      creates the session with secret keys from environment variables.
 *   3. Only mark an order paid from a verified provider webhook.
 * The ShoppingBag and order page render whatever is enabled here.
 */
export interface PaymentProvider {
  id: "cashapp" | "stripe" | "square" | "applepay" | "googlepay";
  label: string;
  kind: "link" | "checkout";
  enabled: boolean;
  href?: string;
  note: string;
}

export const paymentProviders: PaymentProvider[] = [
  {
    id: "cashapp",
    label: "Pay with Cash App",
    kind: "link",
    enabled: true,
    href: business.cashAppUrl,
    note: "Please wait for Kettle King to confirm your order and total before submitting payment.",
  },
  { id: "stripe", label: "Pay by card", kind: "checkout", enabled: false, note: "Coming soon" },
  { id: "square", label: "Pay with Square", kind: "checkout", enabled: false, note: "Coming soon" },
  { id: "applepay", label: "Apple Pay", kind: "checkout", enabled: false, note: "Coming soon" },
  { id: "googlepay", label: "Google Pay", kind: "checkout", enabled: false, note: "Coming soon" },
];

export const activePaymentProviders = paymentProviders.filter((p) => p.enabled);
