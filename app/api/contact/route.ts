import { business } from "@/data/business";
import { contactSchema, type ContactInquiry } from "@/lib/schemas";
import { createInquiryHandler, esc, layout, row, section, table } from "@/lib/server/inquiry";

export const runtime = "nodejs";

export const POST = createInquiryHandler<ContactInquiry>({
  schema: contactSchema,
  kind: "contact",
  refPrefix: "KKC",
  subject: (d) => `New Kettle King Message – ${d.name}: ${d.subject}`,
  replyTo: (d) => d.email,
  ownerHtml: (d, ref, at) =>
    layout(
      `Website message · ${ref}`,
      `<p style="margin:0 0 4px;color:#5a4a3a">Submitted ${esc(at)} (Pacific)</p>` +
        section("From", table(row("Name", d.name) + row("Email", d.email) + row("Phone", d.phone) + row("Subject", d.subject))) +
        section("Message", `<p style="white-space:pre-wrap">${esc(d.message)}</p>`),
    ),
  customer: (d, ref) => ({
    to: d.email,
    subject: `Thanks for contacting Kettle King (${ref})`,
    html: layout(
      "Let's get popping!",
      `<p>Thanks for your message, ${esc(d.name.split(" ")[0])}. Kettle King will get back to you soon.</p><p>Reference: <strong>${esc(ref)}</strong></p><p style="font-size:13px">Need us sooner? Call or text ${esc(business.phoneDisplay)}.</p>`,
    ),
  }),
});
