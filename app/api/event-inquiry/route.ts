import { business } from "@/data/business";
import { eventInquirySchema, type EventInquiry } from "@/lib/schemas";
import { createInquiryHandler, esc, layout, row, section, table } from "@/lib/server/inquiry";

export const runtime = "nodejs";

export const POST = createInquiryHandler<EventInquiry>({
  schema: eventInquirySchema,
  kind: "event",
  refPrefix: "KKE",
  subject: (d) => `New Kettle King Event Invitation – ${d.eventName}`,
  replyTo: (d) => d.email,
  ownerHtml: (d, ref, at) =>
    layout(
      `Event invitation · ${ref}`,
      `<p style="margin:0 0 4px;color:#5a4a3a">Submitted ${esc(at)} (Pacific)</p>` +
        section(
          "Event",
          table(row("Event name", d.eventName) + row("Type", d.eventType) + row("Location", d.location) + row("Date", d.eventDate) + row("Start", d.startTime) + row("End", d.endTime) + row("Expected attendance", d.attendance)),
        ) +
        section("Contact", table(row("Name", d.contactName) + row("Phone", d.phone) + row("Email", d.email))) +
        section("Additional details", d.details ? `<p style="white-space:pre-wrap">${esc(d.details)}</p>` : ""),
    ),
  customer: (d, ref) => ({
    to: d.email,
    subject: `Kettle King received your event invitation (${ref})`,
    html: layout(
      "Thanks for the invite!",
      `<p>We received your invitation for <strong>${esc(d.eventName)}</strong>. Kettle King will check availability and get back to you.</p><p>Reference: <strong>${esc(ref)}</strong></p><p style="font-size:13px">Questions? Call or text ${esc(business.phoneDisplay)}.</p>`,
    ),
  }),
});
