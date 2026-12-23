"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, ChevronLeft, ChevronRight, Clock, MapPin, Navigation, PartyPopper, ShoppingBag } from "lucide-react";
import { bagPricing } from "@/data/flavors";
import { pastEventHighlights, TIMEZONE } from "@/data/events";
import { dayKey, directionsUrl, downloadIcs, eventDate, eventDays, eventTime, googleCalendarUrl, splitEvents } from "@/lib/events";
import { EventInquiryForm } from "./forms/EventInquiryForm";
import { Reveal, SectionHeading } from "./ui";
import { cn, money } from "@/lib/utils";

const laParts = (d: Date) => {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, year: "numeric", month: "numeric" }).formatToParts(d);
  return { y: Number(p.find((x) => x.type === "year")?.value), m: Number(p.find((x) => x.type === "month")?.value) - 1 };
};

function CalendarGrid({ now, eventsByDay, month, setMonth, selected, onSelect }: { now: Date; eventsByDay: Map<string, string[]>; month: { y: number; m: number }; setMonth: (m: { y: number; m: number }) => void; selected: string | null; onSelect: (k: string) => void }) {
  const first = new Date(Date.UTC(month.y, month.m, 1));
  const startDow = first.getUTCDay();
  const daysIn = new Date(Date.UTC(month.y, month.m + 1, 0)).getUTCDate();
  const today = dayKey(now);
  const label = first.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  const cells: (number | null)[] = [...Array(startDow).fill(null), ...Array.from({ length: daysIn }, (_, i) => i + 1)];
  const key = (d: number) => `${String(month.m + 1).padStart(2, "0")}/${String(d).padStart(2, "0")}/${month.y}`;
  const shift = (n: number) => {
    const d = new Date(Date.UTC(month.y, month.m + n, 1));
    setMonth({ y: d.getUTCFullYear(), m: d.getUTCMonth() });
  };
  return (
    <div className="rounded-[28px] border border-gold/40 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <button onClick={() => shift(-1)} className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 hover:bg-cream" aria-label="Previous month">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="font-display text-xl font-black" aria-live="polite">
          {label}
        </p>
        <button onClick={() => shift(1)} className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 hover:bg-cream" aria-label="Next month">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-caramel uppercase">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const k = key(d);
          const has = eventsByDay.get(k);
          const isPast = k !== today && new Date(Date.UTC(month.y, month.m, d, 23)) < now;
          return (
            <button
              key={i}
              disabled={!has}
              onClick={() => onSelect(k)}
              className={cn(
                "relative aspect-square rounded-xl text-sm font-semibold transition",
                has ? (isPast ? "bg-ink/10 text-ink/60" : "bg-royal text-cream shadow-royal hover:scale-105") : "text-ink/70",
                selected === k && "ring-4 ring-gold",
                k === today && !has && "ring-2 ring-ink/30",
              )}
              aria-label={`${k}${has ? `, ${has.length} event` : ""}`}
            >
              {d}
              {has && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center gap-4 text-xs text-ink/60">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-royal" /> Upcoming pop-up
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-ink/10" /> Past
        </span>
      </div>
    </div>
  );
}

export function EventCalendar({ initialNow }: { initialNow: number }) {
  const [now, setNow] = useState(() => new Date(initialNow));
  useEffect(() => setNow(new Date()), []);
  const { upcoming, past } = useMemo(() => splitEvents(now), [now]);
  const [month, setMonth] = useState(() => laParts(upcoming[0] ? new Date(upcoming[0].start) : new Date(initialNow)));
  const [selected, setSelected] = useState<string | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);

  const eventsByDay = useMemo(() => {
    const m = new Map<string, string[]>();
    [...upcoming, ...past].forEach((e) => eventDays(e).forEach((k) => m.set(k, [...(m.get(k) ?? []), e.id])));
    return m;
  }, [upcoming, past]);

  const highlighted = selected ? eventsByDay.get(selected) ?? [] : [];

  return (
    <section id="events" className="relative overflow-clip bg-cream py-20 sm:py-28">
      <div className="container-kk">
        <SectionHeading
          eyebrow="Events & Pop-Ups"
          title={
            <>
              Where We&apos;re <span className="text-royal">Popping Up Next</span>
            </>
          }
          sub={`Farmers markets, craft fairs, festivals, and holiday markets across Northern Nevada. Times shown in Pacific Time.`}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          <div className="space-y-6">
            {upcoming.length === 0 && (
              <div className="rounded-[28px] border-2 border-dashed border-gold/60 bg-popcorn p-8 text-center">
                <p className="font-display text-2xl font-black">New pop-ups coming soon</p>
                <p className="mt-1 text-ink/65">Follow @kettle_kingofnevada on Instagram for the next market date — or invite us to yours.</p>
              </div>
            )}
            {upcoming.map((e) => (
              <Reveal key={e.id}>
                <article className={cn("grid overflow-hidden rounded-[28px] border bg-popcorn shadow-soft transition sm:grid-cols-[250px_1fr]", highlighted.includes(e.id) ? "border-royal ring-4 ring-royal/20" : "border-gold/40")}>
                  {e.image && (
                    <div className="relative aspect-[4/3] sm:aspect-auto">
                      <Image src={e.image} alt={e.imageAlt ?? e.name} fill sizes="(min-width:640px) 250px, 100vw" className="object-cover object-top" />
                      <span className="absolute top-3 left-3 rounded-full bg-royal px-3 py-1 text-[11px] font-black text-cream shadow">UPCOMING</span>
                    </div>
                  )}
                  <div className="p-5 sm:p-6">
                    <p className="eyebrow">{eventDate(e)}</p>
                    <h3 className="mt-1 font-display text-2xl leading-tight font-black sm:text-3xl">{e.name}</h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-ink/80">
                      <li className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-royal" /> {eventTime(e)}
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 text-royal" />
                        <span>
                          {e.venue}
                          {e.address && (
                            <>
                              <br />
                              {e.address}, {e.city}
                            </>
                          )}
                        </span>
                      </li>
                    </ul>
                    {e.description && <p className="mt-3 text-sm text-ink/65">{e.description}</p>}
                    <div className="mt-5 flex flex-wrap gap-2">
                      <a href={directionsUrl(e)} target="_blank" rel="noopener noreferrer" className="btn bg-ink !px-4 !py-2.5 text-xs text-cream hover:bg-burgundy">
                        <Navigation className="h-3.5 w-3.5" /> Get Directions
                      </a>
                      <details className="relative">
                        <summary className="btn cursor-pointer list-none border border-ink/15 !px-4 !py-2.5 text-xs text-ink hover:border-gold [&::-webkit-details-marker]:hidden">
                          <CalendarPlus className="h-3.5 w-3.5" /> Add to Calendar
                        </summary>
                        <div className="absolute z-10 mt-2 w-52 rounded-2xl border border-gold/40 bg-white p-2 shadow-xl">
                          <a href={googleCalendarUrl(e)} target="_blank" rel="noopener noreferrer" className="block rounded-xl px-3 py-2 text-sm hover:bg-cream">
                            Google Calendar
                          </a>
                          <button onClick={() => downloadIcs(e)} className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-cream">
                            Apple / Outlook (.ics)
                          </button>
                        </div>
                      </details>
                      <Link href={`/order?event=${e.id}`} className="btn-royal !px-4 !py-2.5 text-xs">
                        <ShoppingBag className="h-3.5 w-3.5" /> Request Event Pickup
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            <div className="overflow-hidden rounded-[28px] border border-gold/40 bg-white shadow-soft">
              <Image src="/images/gallery/crown-booth.webp" alt="Kettle King booth with a wall of kettle corn bags and a golden crown on the table" width={1600} height={1453} sizes="(min-width:1024px) 700px, 100vw" className="aspect-[16/9] w-full object-cover" />
              <div className="bg-royal px-5 py-4 text-center text-cream">
                <p className="font-display text-2xl font-black">
                  Event deal: {bagPricing.eventDeal.qty} bags for {money(bagPricing.eventDeal.price)}
                </p>
                <p className="text-sm text-cream/85">
                  {money(bagPricing.price)} for one {bagPricing.size}. Find us at a pop-up to save.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <CalendarGrid now={now} eventsByDay={eventsByDay} month={month} setMonth={setMonth} selected={selected} onSelect={setSelected} />
            <button onClick={() => setInviteOpen((o) => !o)} className="btn-gold w-full !py-4" data-pop aria-expanded={inviteOpen}>
              <PartyPopper className="h-4 w-4" /> Invite Kettle King to Your Event
            </button>
          </div>
        </div>

        <AnimatePresence>
          {inviteOpen && (
            <motion.div id="invite" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-10 rounded-[32px] border border-gold/40 bg-popcorn p-6 shadow-soft sm:p-10">
                <h3 className="font-display text-3xl font-black">Invite Kettle King to your event</h3>
                <p className="mt-1 mb-6 text-ink/65">Markets, festivals, school events, weddings, corporate events — tell us about it.</p>
                <EventInquiryForm />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-20">
          <Reveal>
            <h3 className="text-center font-display text-3xl font-black sm:text-4xl">Past Pop-Ups</h3>
            <p className="mt-2 text-center text-ink/65">Thank you, Northern Nevada, for welcoming the King.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {past.map((e) => (
              <Reveal key={e.id}>
                <div className="group h-full overflow-hidden rounded-3xl border border-gold/30 bg-popcorn">
                  {e.image && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={e.image} alt={e.imageAlt ?? e.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover grayscale-[35%] transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-[11px] font-bold tracking-wider text-caramel uppercase">{eventDate(e)}</p>
                    <p className="font-display text-lg leading-tight font-black">{e.name}</p>
                    <p className="text-xs text-ink/60">{e.city}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            {pastEventHighlights.map((p) => (
              <Reveal key={p.id}>
                <div className="group h-full overflow-hidden rounded-3xl border border-gold/30 bg-popcorn">
                  {p.image ? (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={p.image} alt={p.imageAlt ?? p.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top transition duration-500 group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-cream">
                      <div className="absolute inset-x-0 top-0 h-6 bg-[repeating-linear-gradient(90deg,#C81016_0_22px,#FFF5DF_22px_44px)]" />
                      <Image src="/images/logo/kettle-king-badge-256.png" alt="" width={256} height={256} className="mt-4 w-[48%] rounded-full bg-white shadow-md transition duration-500 group-hover:scale-110" />
                    </div>
                  )}
                  <div className="p-4">
                    {p.when && <p className="text-[11px] font-bold tracking-wider text-caramel uppercase">{p.when}</p>}
                    <p className="font-display text-lg leading-tight font-black">{p.name}</p>
                    <p className="text-xs text-ink/60">{p.location}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
