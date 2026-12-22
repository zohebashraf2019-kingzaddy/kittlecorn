import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { business, links } from "@/data/business";
import { CashAppIcon, InstagramIcon } from "./icons";

const quick = [
  { label: "Our Flavors", href: "/#flavors" },
  { label: "About Us", href: "/#about" },
  { label: "Fundraisers", href: "/fundraisers" },
  { label: "Events", href: "/#events" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="awning h-9 w-full" aria-hidden="true" />
      <div className="container-kk grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Link href="/" draggable={false} aria-label="Kettle King of Nevada — back to top" className="shrink-0 rounded-full">
              <Image src="/images/logo/kettle-king-badge-256.png" alt="Kettle King logo" width={96} height={96} className="h-24 w-24 rounded-full" draggable={false} />
            </Link>
            <div>
              <p className="font-display text-2xl font-black">{business.name}</p>
              <p className="script text-lg text-champagne">{business.descriptor}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">{business.description}</p>
          <ul className="mt-6 space-y-2 text-sm text-cream/85">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" /> {business.location}
            </li>
            <li>
              <a href={links.tel} className="flex items-center gap-2 hover:text-champagne">
                <Phone className="h-4 w-4 text-gold" /> {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={links.mailto} className="flex items-center gap-2 break-all hover:text-champagne">
                <Mail className="h-4 w-4 text-gold" /> {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow !text-gold">Quick Links</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
            {quick.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="text-cream/80 hover:text-champagne">
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow !text-gold">Follow & Pay</p>
          <div className="mt-4 flex flex-col gap-3">
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-cream/15 p-3 hover:border-gold/60">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]">
                <InstagramIcon className="h-5 w-5 text-white" />
              </span>
              <span>
                <span className="block text-sm font-bold">Instagram</span>
                <span className="text-xs text-cream/60">{business.instagramHandle}</span>
              </span>
            </a>
            <a href={business.cashAppUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-cream/15 p-3 hover:border-gold/60">
              <CashAppIcon className="h-10 w-10" />
              <span>
                <span className="block text-sm font-bold">Cash App</span>
                <span className="text-xs text-cream/60">{business.cashAppHandle} · after confirmation</span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-kk flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-cream/55 md:flex-row md:text-left">
          <p>© {business.copyrightYear} Kettle King of Nevada. All Rights Reserved.</p>
          <p>
            Website Designed &amp; Developed by{" "}
            <a href={business.developer.url} target="_blank" rel="noopener" className="font-semibold text-champagne hover:underline">
              Nexora Digital LLC
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
