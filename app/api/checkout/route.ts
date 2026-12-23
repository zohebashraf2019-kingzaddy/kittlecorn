import { NextResponse, type NextRequest } from "next/server";
import { checkoutSchema } from "@/lib/schemas";
import { checkoutKeys, checkoutMode, createSquareCheckout, priceOrder } from "@/lib/server/checkout";
import { clientIp, rateLimited } from "@/lib/server/inquiry";

const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: NextRequest) {
  const mode = checkoutMode();
  if (mode === "request") return fail("checkout_off", 503);

  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("validation", 422);
  const data = parsed.data;
  if (data.website || (data.startedAt && Date.now() - data.startedAt < 2500)) return fail("spam_detected", 400);
  if (rateLimited(`checkout:${clientIp(req)}`, 10)) return fail("rate_limited", 429);

  const priced = priceOrder(data);
  if (!priced.ok) return fail(priced.error, 409);
  const { reference, idempotencyKey } = checkoutKeys(data);

  // Demo: nothing is stored, emailed or charged.
  if (mode === "demo") {
    const { lines, totalCents, pickupLabel } = priced.order;
    return NextResponse.json({ ok: true, demo: true, url: "/checkout/demo-payment", summary: { reference, lines, totalCents, pickupLabel } });
  }

  try {
    return NextResponse.json({ ok: true, url: await createSquareCheckout(data, priced.order, reference, idempotencyKey) });
  } catch (e) {
    console.error("[checkout]", e instanceof Error ? e.message : e);
    return fail("square_failed", 502);
  }
}
