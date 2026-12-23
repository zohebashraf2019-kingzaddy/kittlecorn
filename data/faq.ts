import { business } from "./business";
import { bagPricing, menuFlavors } from "./flavors";

export const faqs: { q: string; a: string }[] = [
  {
    q: "How do I place an order?",
    a: `Add your favorite flavors to your bag, then send an order inquiry from the site. You can also call or text ${business.phoneDisplay}, email ${business.email}, or message us on Instagram. Kettle King will reach out to confirm availability, pricing, and pickup before any payment is needed.`,
  },
  {
    q: "What flavors do you offer?",
    a: `Our menu has ${menuFlavors.length} flavors: ${menuFlavors.map((f) => f.name).join(", ")}.`,
  },
  {
    q: "How much is a bag?",
    a: `Each ${bagPricing.size} is $${bagPricing.price}. If you buy at one of our events, it's ${bagPricing.eventDeal.qty} bags for $${bagPricing.eventDeal.price}. Prices are a flat rate, with no sales tax added.`,
  },
  {
    q: "Where can I pick up my order?",
    a: "Kettle King is based in Sparks, Nevada. Pickup arrangements are confirmed directly with you after you send your request — you can also ask to pick up at an upcoming pop-up event.",
  },
  {
    q: "Do you offer bulk orders?",
    a: "Bulk orders can be requested for events, businesses, and groups. Choose “Bulk Order” on the inquiry form or reach out directly so Kettle King can confirm quantities, flavors, and pricing.",
  },
  {
    q: "Can I order popcorn for a wedding or birthday?",
    a: "Absolutely — send an inquiry with your date, guest count, flavors, and any packaging ideas. Custom packaging requests are confirmed by Kettle King.",
  },
  {
    q: "How does the fundraising program work?",
    a: "Kettle King partners with schools, teams, churches, clubs, and nonprofits. Your organization earns a flat 45% of every bag sold, with no upfront deposit. Schedule a kickoff and tasting, sell for 2–3 weeks, then send in your orders and schedule delivery. Start with the fundraiser form or call/text to plan the details.",
  },
  {
    q: "Where can I find your next pop-up event?",
    a: "Check “Where We're Popping Up Next” on this site and follow @kettle_kingofnevada on Instagram, where upcoming markets, fairs, and festivals are posted.",
  },
  {
    q: "How can I pay for my order?",
    a: `Wait for Kettle King to confirm your order and total first. Once confirmed, you can pay with Cash App at ${business.cashAppHandle}. Please don't send payment before your order is confirmed.`,
  },
  {
    q: "Do you offer seasonal flavors?",
    a: "Seasonal specials and promotions are announced on the site and on Instagram.",
  },
  {
    q: "How can I ask about ingredients and allergens?",
    a: `Please contact Kettle King directly at ${business.phoneDisplay} or ${business.email} before ordering if you have allergies or dietary questions. Ingredient and allergen details are provided directly by the business.`,
  },
];

/** Used instead of the answers above while online checkout is on. */
export const onlineFaqAnswers: Record<string, string> = {
  "How do I place an order?": `Add your favorite flavors to your bag and check out online, or call or text ${business.phoneDisplay}. For bulk orders, events, or delivery, send an order request instead. Kettle King will contact you to confirm the pickup time and place.`,
  "How can I pay for my order?": `Pay securely through Square at checkout. If you sent an order request instead, wait for Kettle King to confirm your total, then pay with Cash App at ${business.cashAppHandle}.`,
};
