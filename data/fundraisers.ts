/**
 * FUNDRAISING PROGRAM
 * `profitShare` comes from the official Kettle King Gazette flyer (45% flat).
 * `examplePricePerBag` is ONLY an illustrative calculator default — not a set price.
 */
export const fundraising = {
  profitShare: 0.45,
  headline: "Popping with a Purpose",
  subheading: "Delicious popcorn. Meaningful impact.",
  statement: "Your organization earns 45% of every bag sold.",
  calculatorDefaults: {
    participants: 50,
    bagsPerParticipant: 10,
    examplePricePerBag: 10,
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
  steps: [
    { title: "Reach Out", text: "Call, text, or send the form with your group, timeline, and goal." },
    { title: "Plan Together", text: "Kettle King confirms flavors, pricing, and how orders will be collected." },
    { title: "Sell & Share", text: "Your supporters pick their favorite flavors — easy sales, real snacks." },
    { title: "Earn 45%", text: "Your organization earns 45% of every bag sold." },
  ],
} as const;
