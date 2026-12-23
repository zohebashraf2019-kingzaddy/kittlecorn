/**
 * FUNDRAISING PROGRAM
 * `profitShare` comes from the official Kettle King Gazette flyer (45% flat).
 * Steps, terms and bag prices come from the "Fundraising with Kettle King" sheet
 * and order form. If they change, also update print/fundraiser-packet.html.
 */
export const fundraising = {
  profitShare: 0.45,
  headline: "Popping with a Purpose",
  subheading: "Delicious popcorn. Meaningful impact.",
  statement: "Your organization earns 45% of every bag sold.",
  calculatorDefaults: {
    participants: 50,
    bagsPerParticipant: 10,
    examplePricePerBag: 12,
  },
  organizations: [
    "Schools",
    "Churches",
    "Football Teams",
    "Baseball Teams",
    "Basketball Teams",
    "Soccer Teams",
    "Volleyball Teams",
    "Softball Teams",
    "Cheerleading",
    "Dance Teams",
    "Wrestling",
    "Gymnastics",
    "Nonprofits",
    "Community Organizations",
    "Clubs",
  ],
  bagPrices: [
    { size: "Half gallon", price: 12 },
    { size: "Gallon", price: 18 },
  ],
  steps: [
    { title: "Kickoff & Tasting", text: "Schedule your start date along with a complimentary tasting to build excitement and hand out flyers." },
    { title: "Sell, Sell, Sell!", text: "Run your fundraiser for 2–3 weeks and watch the orders roll in." },
    { title: "Submit Orders & Delivery", text: "Send in your orders using our easy spreadsheet, then schedule delivery (typically within 2–3 weeks). Orders arrive clearly labeled and organized." },
  ],
  reasons: ["No upfront deposit", "100% all-inclusive program with no hidden fees", "A true 45% profit for your organization"],
  payment: "Payment is due in full at delivery. Cash or card accepted (3.5% processing fee for card payments).",
  /** Groups Kettle King has already popped for. */
  pastGroups: [
    { name: "Cal Ripken", kind: "Youth baseball", text: "Kettle corn sales in support of local Cal Ripken baseball." },
    { name: "Pop Warner", kind: "Youth football", text: "Kettle corn sales in support of local Pop Warner football." },
    { name: "Cold Springs Church", kind: "Church youth", text: "Helped the kids earn money for summer camp." },
  ],
  packet: "/downloads/kettle-king-fundraiser-packet.pdf",
  orderForm: "/downloads/kettle-king-fundraiser-order-form.pdf",
} as const;
