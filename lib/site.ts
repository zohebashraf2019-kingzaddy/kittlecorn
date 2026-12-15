export function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Our Flavors", href: "/#flavors" },
  { label: "Build Your Mix", href: "/#build" },
  { label: "Gift Boxes", href: "/#gifts" },
  { label: "Fundraisers", href: "/fundraisers" },
  { label: "Events", href: "/#events" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Our Story", href: "/#story" },
  { label: "Contact", href: "/#contact" },
];
