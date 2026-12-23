import { business } from "@/data/business";

/**
 * PAYMENT PROVIDERS
 * ------------------------------------------------------------------
 * Payment links shown with the order REQUEST form, after Kettle King confirms.
 * Online checkout with Square is separate: see lib/server/checkout.ts.
 */
export interface PaymentProvider {
  id: "cashapp";
  label: string;
  kind: "link";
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
];

export const activePaymentProviders = paymentProviders.filter((p) => p.enabled);
