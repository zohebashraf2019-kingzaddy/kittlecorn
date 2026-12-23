"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, LoaderCircle } from "lucide-react";
import { checkoutFormSchema, pickupWindows, type CheckoutFormValues } from "@/lib/schemas";
import { business, links } from "@/data/business";
import { bagTotals, cn, money, uid } from "@/lib/utils";
import { useBag } from "./BagProvider";
import { BagLine, BagTotals } from "./ShoppingBag";
import { Field, fieldCls } from "./forms/Field";
import { Honeypot } from "./forms/FormStatus";

export const DEMO_KEY = "kettle-king-demo-order";

const messages: Record<string, string> = {
  item_unavailable: "One of the flavors in your bag just became unavailable. Please remove it and try again.",
  event_unavailable: "That event has ended. Please choose another pickup option.",
  pickup_date: "Please choose a pickup date from tomorrow up to 90 days ahead.",
  rate_limited: "Too many tries in a short time. Please wait a few minutes.",
  spam_detected: "That was a little too fast. Please try again.",
};

const pacificDay = (offset: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date(Date.now() + offset * 86400000));

export function CheckoutForm({ events }: { events: { id: string; name: string; venue: string; start: string }[] }) {
  const { items, hydrated } = useBag();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const startedAt = useRef(Date.now());
  const attempt = useRef(uid("co"));
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: { pickup: "local", pickupWindow: "afternoon", eventId: events[0]?.id ?? "", website: "" },
  });
  const pickup = watch("pickup");
  // Coming back from Square with the Back button restores the page mid-"busy".
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && setBusy(false);
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);
  const total = bagTotals(items).confirmed;

  const pay = handleSubmit(async (values) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, items, startedAt: startedAt.current, idempotencyKey: attempt.current }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error);
      if (json.demo) sessionStorage.setItem(DEMO_KEY, JSON.stringify(json.summary));
      window.location.assign(json.url);
    } catch (e) {
      setError(messages[(e as Error).message] ?? `Checkout isn't working right now and you haven't been charged. Please try again, or call or text ${business.phoneDisplay}.`);
      setBusy(false);
    }
  });

  if (!hydrated) return <p className="text-ink/60">Loading your bag…</p>;
  if (!items.length)
    return (
      <div className="card mx-auto max-w-lg p-10 text-center">
        <p className="font-display text-2xl font-black">Your bag is empty</p>
        <Link href="/#flavors" className="btn-royal mt-6">
          Explore flavors
        </Link>
      </div>
    );

  const option = (on: boolean) => cn("flex cursor-pointer items-center gap-2 rounded-2xl border-2 p-3 text-sm font-semibold transition", on ? "border-royal bg-royal/5" : "border-ink/10 bg-white hover:border-gold");

  return (
    <form onSubmit={pay} noValidate className="relative grid gap-8 lg:grid-cols-[1fr_420px]">
      <Honeypot register={register} />
      <div className="space-y-6">
        <fieldset className="card p-6">
          <legend className="sr-only">Your information</legend>
          <h2 className="font-display text-2xl font-black">1. Your information</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" htmlFor="c-name" error={errors.fullName?.message} className="sm:col-span-2">
              <input id="c-name" autoComplete="name" className={fieldCls(errors.fullName)} {...register("fullName")} />
            </Field>
            <Field label="Phone Number" htmlFor="c-phone" error={errors.phone?.message}>
              <input id="c-phone" type="tel" autoComplete="tel" className={fieldCls(errors.phone)} {...register("phone")} />
            </Field>
            <Field label="Email Address" htmlFor="c-email" error={errors.email?.message}>
              <input id="c-email" type="email" autoComplete="email" className={fieldCls(errors.email)} {...register("email")} />
            </Field>
          </div>
        </fieldset>

        <fieldset className="card p-6">
          <legend className="sr-only">Pickup</legend>
          <h2 className="font-display text-2xl font-black">2. Pickup</h2>
          {events.length > 0 && (
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <label className={option(pickup === "local")}>
                <input type="radio" value="local" className="accent-royal" {...register("pickup")} /> Local pickup
              </label>
              <label className={option(pickup === "event")}>
                <input type="radio" value="event" className="accent-royal" {...register("pickup")} /> Pick up at an event
              </label>
            </div>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {pickup === "event" ? (
              <Field label="Which event?" htmlFor="c-event" error={errors.eventId?.message} className="sm:col-span-2">
                <select id="c-event" className="field" {...register("eventId")}>
                  {events.map((e) => (
                    <option key={e.id} value={e.id}>
                      {new Date(e.start).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/Los_Angeles" })}: {e.name}
                    </option>
                  ))}
                </select>
              </Field>
            ) : (
              <>
                <Field label="Preferred Pickup Date" htmlFor="c-date" error={errors.pickupDate?.message}>
                  <input id="c-date" type="date" min={pacificDay(1)} max={pacificDay(90)} className={fieldCls(errors.pickupDate)} {...register("pickupDate")} />
                </Field>
                <Field label="Preferred Time" htmlFor="c-window">
                  <select id="c-window" className="field" {...register("pickupWindow")}>
                    {pickupWindows.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </>
            )}
            <Field label="Notes" htmlFor="c-notes" optional error={errors.notes?.message} className="sm:col-span-2">
              <textarea id="c-notes" rows={3} className="field" {...register("notes")} />
            </Field>
          </div>
          <p className="mt-3 text-sm text-ink/65">Kettle King will contact you after you order to confirm the exact pickup time and place.</p>
        </fieldset>

        <p className="text-sm text-ink/70">
          Allergies or ingredient questions? Please{" "}
          <a href={links.tel} className="font-semibold underline">
            call or text {business.phoneDisplay}
          </a>{" "}
          before you pay. Need a bulk order, event catering, or delivery?{" "}
          <Link href="/order" className="font-semibold underline">
            Send a request instead
          </Link>
          .
        </p>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card overflow-hidden">
          <p className="bg-ink px-5 py-4 font-display text-xl font-black text-cream">3. Review and pay</p>
          <div className="space-y-4 p-5">
            <ul className="flex max-h-[380px] flex-col gap-3 overflow-y-auto pr-1">
              {items.map((it) => (
                <BagLine key={it.id} item={it} compact />
              ))}
            </ul>
            <BagTotals items={items} online />
            {error && (
              <p role="alert" className="rounded-2xl border border-royal/40 bg-royal/5 p-3 text-sm font-semibold text-royal">
                {error}
              </p>
            )}
            <button type="submit" disabled={busy} className="btn-royal w-full !py-4 disabled:opacity-60">
              {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} {busy ? "Opening secure payment…" : `Continue to payment · ${money(total)}`}
            </button>
            <p className="text-center text-xs text-ink/60">You&apos;ll pay on Square&apos;s secure page. Kettle King never sees your card number.</p>
          </div>
        </div>
      </aside>
    </form>
  );
}
