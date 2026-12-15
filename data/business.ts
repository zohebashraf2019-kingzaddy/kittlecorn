/**
 * BUSINESS INFORMATION
 * Edit these values to update contact details everywhere on the site.
 * Only confirmed details live here — never add a storefront address or hours
 * unless the owner provides them.
 */
export const business = {
  name: "Kettle King of Nevada",
  shortName: "Kettle King",
  tagline: "Gourmet Flavors. Hand-Popped Perfection.",
  secondaryTagline: "Every Kernel Deserves a Crown.",
  descriptor: "Gourmet Hand-Popped Kettle Corn",
  city: "Sparks",
  state: "NV",
  stateLong: "Nevada",
  location: "Sparks, Nevada",
  serviceArea: ["Reno", "Sparks", "Carson City", "Gardnerville", "Minden"],
  serviceAreaText:
    "Reno, Sparks, Carson City, Gardnerville, Minden, and surrounding Northern Nevada communities.",
  phoneDisplay: "(775) 895-0896",
  phoneE164: "+17758950896",
  email: "kettlekingofnevada@gmail.com",
  instagramHandle: "@kettle_kingofnevada",
  instagramUrl: "https://www.instagram.com/kettle_kingofnevada/",
  cashAppHandle: "$kettlekingofnevada",
  cashAppUrl: "https://cash.app/$kettlekingofnevada",
  description:
    "Kettle King of Nevada is a locally owned family business serving gourmet, hand-popped kettle corn made right here in Sparks, Nevada.",
  developer: {
    name: "Nexora Digital LLC",
    url: "https://www.nexoradigital.live",
  },
  copyrightYear: 2026,
} as const;

export const links = {
  tel: `tel:${business.phoneE164}`,
  sms: `sms:${business.phoneE164}`,
  mailto: `mailto:${business.email}`,
};
