import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone, ShoppingBag } from "lucide-react";
import { business, links } from "@/data/business";
import { CashAppIcon, InstagramIcon } from "./icons";
import { ContactForm } from "./forms/ContactForm";
import { Reveal, SectionHeading } from "./ui";

const cards = [
  { icon: Phone, label: "Call", value: business.phoneDisplay, href: links.tel, cta: "Call Now" },
  { icon: MessageSquare, label: "Text", value: business.phoneDisplay, href: links.sms, cta: "Send a Text" },
  { icon: Mail, label: "Email", value: business.email, href: links.mailto, cta: "Send an Email" },
  { icon: InstagramIcon, label: "Instagram", value: business.instagramHandle, href: business.instagramUrl, cta: "Message on Instagram", external: true },
  { icon: CashAppIcon, label: "Cash App", value: business.cashAppHandle, href: business.cashAppUrl, cta: "Pay after confirmation", external: true },
  { icon: MapPin, label: "Location", value: business.location, cta: "Serving Northern Nevada" },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-clip bg-burgundy py-20 text-cream sm:py-28">
      <div className="stripes-gold absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-kk relative">
        <SectionHeading
          light
          eyebrow="Contact"
          title={<>Let&apos;s Get <span className="gold-text">Popping!</span></>}
          sub="Have a question, a custom flavor idea, or an upcoming event? We'd love to hear from you."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => {
            const Inner = (
              <>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold text-ink">
                  <c.icon className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold tracking-wider text-champagne uppercase">{c.label}</span>
                  <span className={`block font-display font-black ${c.value.length > 22 ? "text-base break-all" : "text-xl"}`}>{c.value}</span>
                  <span className="mt-0.5 block text-sm text-cream/70 group-hover:text-champagne">{c.cta} {c.href && "→"}</span>
                </span>
              </>
            );
            return (
              <Reveal key={c.label} delay={i * 0.04}>
                {c.href ? (
                  <a href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener noreferrer" : undefined} className="group flex h-full items-center gap-4 rounded-3xl border border-cream/15 bg-cream/5 p-5 transition hover:-translate-y-1 hover:border-gold hover:bg-cream/10">
                    {Inner}
                  </a>
                ) : (
                  <div className="group flex h-full items-center gap-4 rounded-3xl border border-cream/15 bg-cream/5 p-5">{Inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={links.tel} className="btn-gold">
            <Phone className="h-4 w-4" /> Call Now
          </a>
          <a href={links.sms} className="btn-ghost-light">
            <MessageSquare className="h-4 w-4" /> Send a Text
          </a>
          <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
            <InstagramIcon className="h-4 w-4" /> Message on Instagram
          </a>
          <a href={links.mailto} className="btn-ghost-light">
            <Mail className="h-4 w-4" /> Send an Email
          </a>
          <Link href="/order" className="btn-royal">
            <ShoppingBag className="h-4 w-4" /> Request an Order
          </Link>
        </div>

        <Reveal className="mx-auto mt-14 max-w-3xl rounded-[32px] bg-popcorn p-6 text-ink shadow-2xl sm:p-10">
          <h3 className="font-display text-3xl font-black">Send us a message</h3>
          <p className="mt-1 mb-6 text-ink/65">We typically reply by phone, text, or email.</p>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
