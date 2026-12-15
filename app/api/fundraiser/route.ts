import { business } from "@/data/business";
import { fundraiserSchema, type FundraiserInquiry } from "@/lib/schemas";
import { createInquiryHandler, esc, layout, row, section, table } from "@/lib/server/inquiry";

export const runtime = "nodejs";

export const POST = createInquiryHandler<FundraiserInquiry>({
  schema: fundraiserSchema,
  kind: "fundraiser",
  refPrefix: "KKF",
  subject: (d) => `New Kettle King Fundraiser Inquiry – ${d.organization}`,
  replyTo: (d) => d.email,
  ownerHtml: (d, ref, at) =>
    layout(
      `Fundraiser inquiry · ${ref}`,
      `<p style="margin:0 0 4px;color:#5a4a3a">Submitted ${esc(at)} (Pacific)</p>` +
        section("Organization", table(row("Organization", d.organization) + row("Type", d.orgType) + row("Estimated participants", d.participants) + row("Fundraising goal", d.goal))) +
        section("Contact", table(row("Contact person", d.contactName) + row("Phone", d.phone) + row("Email", d.email))) +
        section("Timeline", table(row("Preferred start", d.startDate) + row("Preferred end", d.endDate))) +
        section("Additional information", d.details ? `<p style="white-space:pre-wrap">${esc(d.details)}</p>` : ""),
    ),
  customer: (d, ref) => ({
    to: d.email,
    subject: `Your Kettle King fundraiser request (${ref})`,
    html: layout(
      "Let's pop with a purpose!",
      `<p>Thanks for reaching out about a fundraiser for <strong>${esc(d.organization)}</strong>. Kettle King will contact you to plan the details.</p><p>Reference: <strong>${esc(ref)}</strong></p><p style="font-size:13px">Questions? Call or text ${esc(business.phoneDisplay)}.</p>`,
    ),
  }),
});
