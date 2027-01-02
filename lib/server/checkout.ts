import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { bagPricing, getFlavor } from "@/data/flavors";
import { scheduledEvents, TIMEZONE } from "@/data/events";
import { siteUrl } from "@/lib/site";
import { pickupWindows, type CheckoutOrder } from "@/lib/schemas";

/**
 * ONLINE CHECKOUT
 * ------------------------------------------------------------------
 *  square  → SQUARE_ACCESS_TOKEN and SQUARE_LOCATION_ID are set. Real payments
 *            on Square's own hosted page (or test ones in the sandbox).
 *  demo    → no Square keys yet. The full flow can be clicked through, clearly
 *            labeled, and no money moves. On in Vercel previews and local
 *            development, or anywhere with CHECKOUT_DEMO=true.
 *  request → live site without Square keys. Checkout is hidden and customers
 *            use the order request form at /order.
 */
export type CheckoutMode = "square" | "demo" | "request";

export function checkoutMode(): CheckoutMode {
  if (process.env.SQUARE_ACCESS_TOKEN && process.env.SQUARE_LOCATION_ID) return "square";
  const testing = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
  return testing || process.env.CHECKOUT_DEMO === "true" ? "demo" : "request";
}

/** Sandbox unless SQUARE_ENVIRONMENT is exactly "production", so nobody is charged by accident. */
export const squareIsLive = () => process.env.SQUARE_ENVIRONMENT === "production";

/** Marks orders made on this website, so in-person Square sales are ignored. */
const SOURCE = "kettle-king-website";

/* ───────── small helpers ───────── */

const laDate = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

/** Turns a Pacific date and "HH:mm" into an exact moment, daylight saving included. */
function pacific(date: string, time: string) {
  const winter = new Date(`${date}T${time}:00-08:00`);
  const hour = new Intl.DateTimeFormat("en-GB", { timeZone: TIMEZONE, hour: "2-digit", hourCycle: "h23" }).format(winter);
  return Number(hour) === Number(time.slice(0, 2)) ? winter : new Date(`${date}T${time}:00-07:00`);
}

function usPhone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? `+1${digits}` : undefined;
}

/* ───────── pricing: always worked out here, never taken from the browser ───────── */

export interface PricedOrder {
  lines: { name: string; qty: number; unitCents: number }[];
  totalCents: number;
  pickupAt: Date;
  pickupLabel: string;
}

export function priceOrder(d: CheckoutOrder): { ok: true; order: PricedOrder } | { ok: false; error: string } {
  const lines: PricedOrder["lines"] = [];
  for (const it of d.items) {
    const f = getFlavor(it.flavorId);
    if (!f?.available || f.price == null) return { ok: false, error: "item_unavailable" };
    lines.push({ name: `${f.name.replace(/ Kettle$/, "")} Kettle Corn (${bagPricing.size})`, qty: it.qty, unitCents: Math.round(f.price * 100) });
  }
  const totalCents = lines.reduce((sum, l) => sum + l.qty * l.unitCents, 0);

  if (d.pickup === "event") {
    const e = scheduledEvents.find((x) => x.id === d.eventId);
    if (!e || new Date(e.end) <= new Date()) return { ok: false, error: "event_unavailable" };
    const start = new Date(Math.max(+new Date(e.start), Date.now() + 60 * 60 * 1000));
    return { ok: true, order: { lines, totalCents, pickupAt: start, pickupLabel: `At ${e.name}, ${e.venue}` } };
  }

  const w = pickupWindows.find((x) => x.id === d.pickupWindow);
  const date = d.pickupDate ?? "";
  const last = laDate(new Date(Date.now() + 90 * 86400000));
  if (!w || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date <= laDate(new Date()) || date > last) return { ok: false, error: "pickup_date" };
  const at = pacific(date, w.time);
  if (Number.isNaN(+at)) return { ok: false, error: "pickup_date" };
  const day = new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, weekday: "long", month: "long", day: "numeric" }).format(at);
  return { ok: true, order: { lines, totalCents, pickupAt: at, pickupLabel: `Local pickup, ${day}, ${w.label.toLowerCase()} preferred` } };
}

/** The same submission always gets the same reference, so a double tap can't create two orders. */
export function checkoutKeys(d: CheckoutOrder) {
  const { startedAt: _s, website: _w, ...stable } = d;
  const hash = createHash("sha256").update(JSON.stringify(stable)).digest("hex");
  return { idempotencyKey: hash, reference: `KK-${laDate(new Date()).slice(2).replace(/-/g, "")}-${hash.slice(0, 6).toUpperCase()}` };
}

/* ───────── Square ───────── */

async function square<T>(path: string, init?: { method: string; body: unknown }): Promise<T> {
  const base = squareIsLive() ? "https://connect.squareup.com" : "https://connect.squareupsandbox.com";
  const res = await fetch(base + path, {
    method: init?.method ?? "GET",
    headers: {
      Authorization: `Bearer ${process.env.SQUARE_ACCESS_TOKEN}`,
      "Square-Version": "2026-12-16",
      "Content-Type": "application/json",
    },
    body: init ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const codes = (json.errors ?? []).map((e: { code?: string; field?: string }) => `${e.code}:${e.field ?? ""}`).join(", ");
    throw new Error(`Square ${res.status} ${codes}`);
  }
  return json as T;
}

export interface SquareOrder {
  id: string;
  location_id: string;
  reference_id?: string;
  metadata?: Record<string, string>;
  line_items?: { name?: string; quantity: string; total_money?: { amount: number } }[];
  total_money?: { amount: number };
  net_amount_due_money?: { amount: number };
  tenders?: unknown[];
  fulfillments?: { pickup_details?: { note?: string; recipient?: { display_name?: string; email_address?: string; phone_number?: string } } }[];
}

export async function createSquareCheckout(d: CheckoutOrder, order: PricedOrder, reference: string, idempotencyKey: string) {
  const phone = usPhone(d.phone);
  const metadata: Record<string, string> = { source: SOURCE, pickup: order.pickupLabel.slice(0, 255), phone: d.phone, email: d.email };
  const { payment_link: link, related_resources: related } = await square<{
    payment_link: { url: string };
    related_resources?: { orders?: SquareOrder[] };
  }>("/v2/online-checkout/payment-links", {
    method: "POST",
    body: {
      idempotency_key: idempotencyKey,
      description: `Website order ${reference}`,
      order: {
        location_id: process.env.SQUARE_LOCATION_ID,
        reference_id: reference,
        metadata,
        line_items: order.lines.map((l) => ({ name: l.name, quantity: String(l.qty), base_price_money: { amount: l.unitCents, currency: "USD" } })),
        // Flat rate: never let Square add tax or automatic discounts.
        pricing_options: { auto_apply_taxes: false, auto_apply_discounts: false },
        fulfillments: [
          {
            type: "PICKUP",
            state: "PROPOSED",
            pickup_details: {
              schedule_type: "SCHEDULED",
              pickup_at: order.pickupAt.toISOString(),
              note: [order.pickupLabel, d.notes].filter(Boolean).join(". ").slice(0, 500),
              recipient: { display_name: d.fullName, email_address: d.email, ...(phone && { phone_number: phone }) },
            },
          },
        ],
      },
      checkout_options: {
        redirect_url: `${siteUrl()}/checkout/complete`,
        ask_for_shipping_address: false,
        accepted_payment_methods: { apple_pay: true, google_pay: true, cash_app_pay: false, afterpay_clearpay: false },
      },
      pre_populated_data: { buyer_email: d.email, ...(phone && { buyer_phone_number: phone }) },
      payment_note: `Kettle King website order ${reference}`,
    },
  });
  const charged = related?.orders?.[0]?.total_money?.amount;
  if (charged !== undefined && charged !== order.totalCents) throw new Error(`Square total ${charged} does not match ${order.totalCents}`);
  return link.url;
}

/** Returns the order only if it was made on this website. */
export async function getWebsiteOrder(id: string): Promise<SquareOrder | null> {
  if (!/^[A-Za-z0-9_-]{10,192}$/.test(id)) return null;
  const { order } = await square<{ order?: SquareOrder }>(`/v2/orders/${id}`);
  return order?.metadata?.source === SOURCE && order.location_id === process.env.SQUARE_LOCATION_ID ? order : null;
}

export const isPaid = (o: SquareOrder) => Boolean(o.tenders?.length) && o.net_amount_due_money?.amount === 0;

export const webhookUrl = () => process.env.SQUARE_WEBHOOK_URL || `${siteUrl()}/api/webhooks/square`;

export function validSquareSignature(body: string, signature: string | null) {
  const key = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY;
  if (!key || !signature) return false;
  const expected = Buffer.from(createHmac("sha256", key).update(webhookUrl() + body).digest("base64"));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
