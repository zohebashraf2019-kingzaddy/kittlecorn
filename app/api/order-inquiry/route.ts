import { business } from "@/data/business";
import { orderInquirySchema, type OrderInquiry } from "@/lib/schemas";
import { createInquiryHandler, esc, layout, row, section, table } from "@/lib/server/inquiry";
import { bagTotals, describeItem, money, unitPrice } from "@/lib/utils";

export const runtime = "nodejs";

function itemsHtml(d: OrderInquiry) {
  if (!d.items.length) return `<p style="color:#760910">No products were added to the bag — see special instructions.</p>`;
  const rows = d.items
    .map((it) => {
      const { title, lines } = describeItem(it);
      const p = unitPrice(it);
      return `<tr>
        <td style="padding:10px 12px 10px 0;border-bottom:1px solid #F3E3B8;vertical-align:top">
          <strong style="color:#171310">${esc(title)}</strong>
          <span style="display:inline-block;margin-left:6px;font-size:11px;color:#A85C24;text-transform:uppercase">${esc(it.kind === "mix" ? "Custom mix" : it.kind === "giftbox" ? "Gift box" : "Flavor")}</span>
          ${lines.map((l) => `<div style="color:#5a4a3a;font-size:13px">${esc(l)}</div>`).join("")}
        </td>
        <td style="padding:10px 0;border-bottom:1px solid #F3E3B8;text-align:right;vertical-align:top;white-space:nowrap">
          Qty ${it.qty}<br/><span style="font-size:12px;color:#A85C24">${p == null ? "Price to confirm" : `${money(p)} each`}</span>
        </td></tr>`;
    })
    .join("");
  const t = bagTotals(d.items);
  const totalLine =
    t.confirmed > 0
      ? `<p style="margin:12px 0 0">Confirmed-price items: <strong>${money(t.confirmed)}</strong>${t.unpriced ? ` + ${t.unpriced} item(s) to be priced` : ""}</p>`
      : `<p style="margin:12px 0 0">All pricing to be confirmed by Kettle King.</p>`;
  return `<table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>${totalLine}`;
}

export const POST = createInquiryHandler<OrderInquiry>({
  schema: orderInquirySchema,
  kind: "order",
  refPrefix: "KK",
  subject: (d) => `New Kettle King Order Inquiry – ${d.fullName}`,
  replyTo: (d) => d.email,
  ownerHtml: (d, ref, at) =>
    layout(
      `New order inquiry · ${ref}`,
      `<p style="margin:0 0 4px;color:#5a4a3a">Submitted ${esc(at)} (Pacific)</p>` +
        section("Customer", table(row("Name", d.fullName) + row("City", d.city) + row("Order type", d.orderType))) +
        section("Contact", table(row("Phone", d.phone) + row("Email", d.email) + row("Preferred contact", d.contactMethod))) +
        section(
          "Pickup",
          table(row("Fulfillment", d.fulfillment) + row("Preferred pickup date", d.pickupDate) + row("Preferred pickup time", d.pickupTime) + row("Event date", d.eventDate)),
        ) +
        section("Selected products & custom mixes", itemsHtml(d)) +
        section("Special instructions", d.instructions ? `<p style="white-space:pre-wrap">${esc(d.instructions)}</p>` : "") +
        `<p style="margin-top:24px;padding:12px;background:#FFF5DF;border-radius:10px;font-size:13px">Reference <strong>${esc(ref)}</strong>. Reply to this email to reach the customer directly. Remember to confirm availability, pricing, and pickup before requesting payment via Cash App.</p>`,
    ),
  customer: (d, ref) => ({
    to: d.email,
    subject: `We received your Kettle King request (${ref})`,
    html: layout(
      `Thank you, ${d.fullName.split(" ")[0]}!`,
      `<p>Thank you for creating something delicious with Kettle King! We've received your request and will contact you to confirm availability, pricing, and pickup details.</p>
       <p style="font-weight:bold;color:#C81016">Your order is pending confirmation.</p>
       <p>Reference number: <strong>${esc(ref)}</strong></p>` +
        section("Your request", itemsHtml(d)) +
        `<p style="font-size:13px;color:#5a4a3a">Please wait for Kettle King to confirm your order and total before submitting payment. Questions? Call or text ${esc(business.phoneDisplay)}.</p>`,
    ),
  }),
});
