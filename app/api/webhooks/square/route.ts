import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { business } from "@/data/business";
import { getWebsiteOrder, squareIsLive, validSquareSignature, type SquareOrder } from "@/lib/server/checkout";
import { esc, layout, row, section, table } from "@/lib/server/inquiry";
import { money } from "@/lib/utils";

interface PaymentEvent {
  type?: string;
  data?: { object?: { payment?: { id: string; status?: string; order_id?: string; created_at?: string; updated_at?: string; receipt_url?: string; refunded_money?: { amount?: number } } } };
}

const itemsTable = (o: SquareOrder) =>
  table((o.line_items ?? []).map((l) => row(`${l.quantity} ×`, `${l.name ?? ""}  ${money((l.total_money?.amount ?? 0) / 100)}`)).join("") + row("Total paid", money((o.total_money?.amount ?? 0) / 100)));

/** Square calls this after a payment. It is the only thing that announces an order as paid. */
export async function POST(req: NextRequest) {
  const body = await req.text();
  if (!validSquareSignature(body, req.headers.get("x-square-hmacsha256-signature"))) return new NextResponse("invalid signature", { status: 401 });

  const event = JSON.parse(body) as PaymentEvent;
  const p = event.data?.object?.payment;
  if (!event.type?.startsWith("payment.") || p?.status !== "COMPLETED" || !p.order_id) return NextResponse.json({ ok: true });
  // Refunds and late bookkeeping updates also arrive as "payment.updated".
  const age = +new Date(p.updated_at ?? 0) - +new Date(p.created_at ?? 0);
  if ((p.refunded_money?.amount ?? 0) > 0 || age > 12 * 60 * 60 * 1000) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    console.error("[square] paid order received but order emails are not configured");
    return NextResponse.json({ ok: true });
  }

  try {
    const order = await getWebsiteOrder(p.order_id);
    if (!order) return NextResponse.json({ ok: true }); // an in-person sale, not a website order
    const m = order.metadata ?? {};
    const d = order.fulfillments?.[0]?.pickup_details;
    const name = d?.recipient?.display_name ?? "Customer";
    const ref = order.reference_id ?? order.id;
    const test = squareIsLive() ? "" : "[TEST] ";
    const owner = process.env.OWNER_EMAIL || business.email;
    const resend = new Resend(apiKey);

    // Idempotency keys stop repeat emails when Square sends the same event again.
    const toOwner = await resend.emails.send(
      {
        from,
        to: [owner],
        ...(m.email && { replyTo: m.email }),
        subject: `${test}Paid website order ${ref} from ${name}`,
        html: layout(
          `${test}Paid order · ${ref}`,
          section("Items", itemsTable(order)) +
            section("Customer", table(row("Name", name) + row("Phone", m.phone) + row("Email", m.email))) +
            section("Pickup", table(row("Pickup", m.pickup) + row("Details", d?.note))) +
            `<p style="margin-top:24px;padding:12px;background:#FFF5DF;border-radius:10px;font-size:13px">Paid through Square. Contact the customer to set the pickup time and place. Refunds are made in your Square Dashboard.</p>`,
        ),
      },
      { idempotencyKey: `paid-owner-${p.id}` },
    );
    if (toOwner.error) throw new Error(toOwner.error.message);

    if (m.email) {
      const toCustomer = await resend.emails.send(
        {
          from,
          to: [m.email],
          replyTo: owner,
          subject: `${test}Your Kettle King order ${ref}`,
          html: layout(
            `Thank you, ${name.split(" ")[0]}!`,
            `<p>Your payment went through and your order is in. Kettle King will contact you to arrange the pickup time and place.</p><p>Order number: <strong>${esc(ref)}</strong></p>` +
              section("Your order", itemsTable(order)) +
              section("Pickup", table(row("Pickup", m.pickup))) +
              `<p style="font-size:13px;color:#5a4a3a">Questions? Call or text ${esc(business.phoneDisplay)}.</p>`,
          ),
        },
        { idempotencyKey: `paid-customer-${p.id}` },
      );
      if (toCustomer.error) console.error("[square] customer email", toCustomer.error.message);
    }
  } catch (e) {
    console.error("[square]", e instanceof Error ? e.message : e);
    return new NextResponse("retry", { status: 500 }); // Square will try again
  }
  return NextResponse.json({ ok: true });
}
