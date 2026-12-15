import { scheduledEvents, TIMEZONE, type ScheduledEvent } from "@/data/events";

export function splitEvents(now: Date = new Date()) {
  const upcoming = scheduledEvents.filter((e) => new Date(e.end) >= now).sort((a, b) => +new Date(a.start) - +new Date(b.start));
  const past = scheduledEvents.filter((e) => new Date(e.end) < now).sort((a, b) => +new Date(b.start) - +new Date(a.start));
  return { upcoming, past };
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, ...opts });

export const eventDate = (e: ScheduledEvent) => {
  const s = new Date(e.start);
  const en = new Date(e.end);
  const sameDay = fmt({ year: "numeric", month: "numeric", day: "numeric" }).format(s) === fmt({ year: "numeric", month: "numeric", day: "numeric" }).format(en);
  return sameDay
    ? fmt({ weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(s)
    : `${fmt({ month: "long", day: "numeric" }).format(s)} – ${fmt({ month: "long", day: "numeric", year: "numeric" }).format(en)}`;
};

export const eventTime = (e: ScheduledEvent) => `${fmt({ hour: "numeric", minute: "2-digit" }).format(new Date(e.start))} – ${fmt({ hour: "numeric", minute: "2-digit" }).format(new Date(e.end))}`;

export const dayKey = (d: Date) => fmt({ year: "numeric", month: "2-digit", day: "2-digit" }).format(d); // MM/DD/YYYY in LA

export function eventDays(e: ScheduledEvent) {
  const keys: string[] = [];
  const end = new Date(e.end);
  for (let t = new Date(e.start); t <= end; t = new Date(t.getTime() + 86400000)) keys.push(dayKey(t));
  const last = dayKey(end);
  if (!keys.includes(last)) keys.push(last);
  return keys;
}

export const directionsUrl = (e: ScheduledEvent) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent([e.venue, e.address, e.city].filter(Boolean).join(", "))}`;

const icsDate = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function googleCalendarUrl(e: ScheduledEvent) {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `Kettle King at ${e.name}`,
    dates: `${icsDate(e.start)}/${icsDate(e.end)}`,
    details: `Find Kettle King gourmet hand-popped kettle corn at ${e.venue}. ${e.description ?? ""}`.trim(),
    location: [e.venue, e.address, e.city].filter(Boolean).join(", "),
    ctz: TIMEZONE,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function downloadIcs(e: ScheduledEvent) {
  const esc = (s: string) => s.replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kettle King of Nevada//Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${e.id}@kettlekingofnevada`,
    `DTSTAMP:${icsDate(new Date().toISOString())}`,
    `DTSTART:${icsDate(e.start)}`,
    `DTEND:${icsDate(e.end)}`,
    `SUMMARY:${esc(`Kettle King at ${e.name}`)}`,
    `LOCATION:${esc([e.venue, e.address, e.city].filter(Boolean).join(", "))}`,
    `DESCRIPTION:${esc(`Gourmet hand-popped kettle corn by Kettle King of Nevada. ${e.description ?? ""}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `kettle-king-${e.id}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
