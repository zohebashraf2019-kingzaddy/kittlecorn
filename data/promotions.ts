/**
 * PROMOTIONS
 * ------------------------------------------------------------------
 * The featured promotion hides itself automatically after `endsAt`
 * (America/Los_Angeles). To extend it, change `endsAt` or set
 * `extended: true`. Set `enabled: false` to hide it immediately.
 */

export interface Promotion {
  id: string;
  enabled: boolean;
  extended: boolean;
  eyebrow: string;
  title: string;
  headline: string;
  bagsIncluded: number;
  price: number;
  details: string[];
  startsAt: string;
  endsAt: string;
  image: string;
  imageAlt: string;
}

export const christmasSpecial: Promotion = {
  id: "christmas-special-2026",
  enabled: true,
  extended: false,
  eyebrow: "Christmas Special",
  title: "3 Bags for $25",
  headline: "Choose any three flavors.",
  bagsIncluded: 3,
  price: 25,
  details: [
    "Choose any three flavors",
    "Includes a festive holiday gift box",
    "Order now through Christmas",
  ],
  startsAt: "2026-11-01T00:00:00-07:00",
  endsAt: "2026-12-25T23:59:59-08:00",
  image: "/images/promotions/christmas-special.webp",
  imageAlt:
    "Kettle King Christmas Special: three gold bags of Chile Lime, Original Kettle and Caramel beside a striped gift box — 3 bags for $25",
};

export function isPromotionActive(p: Promotion, now: Date = new Date()): boolean {
  if (!p.enabled) return false;
  if (now < new Date(p.startsAt)) return false;
  if (p.extended) return true;
  return now <= new Date(p.endsAt);
}

/** Additional gift options — inquiry only, no prices until confirmed. */
export const giftInquiryOptions = [
  { id: "birthday", title: "Birthday Gift Boxes", blurb: "A crowned treat for the birthday royalty in your life." },
  { id: "corporate", title: "Corporate Gift Boxes", blurb: "Client and partner gifts with a local Nevada touch." },
  { id: "wedding", title: "Wedding Favors", blurb: "Sweet send-offs your guests will actually eat." },
  { id: "holiday", title: "Holiday Gift Boxes", blurb: "Seasonal boxes for family, neighbors, and teachers." },
  { id: "employee", title: "Employee Appreciation Gifts", blurb: "Say thanks to the team with something delicious." },
  { id: "party-favors", title: "Custom Party Favors", blurb: "Mini bags for showers, parties, and celebrations." },
] as const;
