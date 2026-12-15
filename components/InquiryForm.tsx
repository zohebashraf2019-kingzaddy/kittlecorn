"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShoppingBag, Sparkles } from "lucide-react";
import { contactMethods, fulfillmentOptions, orderInquirySchema, orderTypes, type OrderInquiry } from "@/lib/schemas";
import { scheduledEvents } from "@/data/events";
import { business } from "@/data/business";
import { useBag } from "./BagProvider";
import { BagLine, BagTotals, CashAppNotice } from "./ShoppingBag";
import { Field, fieldCls } from "./forms/Field";
import { FormStatus, Honeypot, SubmitButton } from "./forms/FormStatus";
import { useInquiry } from "./forms/useInquiry";
import { describeItem } from "@/lib/utils";
import { cn } from "@/lib/utils";

type FormValues = Omit<OrderInquiry, "items">;

export function InquiryForm() {
  const params = useSearchParams();
  const { items, hydrated, clear } = useBag();
  const { state, submit, reset } = useInquiry("/api/order-inquiry");

  const initialType = (orderTypes as readonly string[]).includes(params.get("type") ?? "") ? (params.get("type") as OrderInquiry["orderType"]) : undefined;
  const eventId = params.get("event");
  const ev = scheduledEvents.find((e) => e.id === eventId);
  const note = params.get("note");

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(orderInquirySchema.omit({ items: true })),
    defaultValues: {
      contactMethod: "Text Message",
      orderType: initialType ?? "Individual Order",
      fulfillment: ev ? "Pickup at an Upcoming Event" : "Local Pickup",
      instructions: [note ? `Interested in: ${note}` : "", ev ? `Pickup at: ${ev.name} (${ev.venue})` : ""].filter(Boolean).join("\n"),
    },
  });

  // Infer a sensible order type from the bag
  useEffect(() => {
    if (!hydrated || initialType) return;
    if (items.some((i) => i.kind === "giftbox")) setValue("orderType", "Gift Box");
    else if (items.some((i) => i.kind === "mix")) setValue("orderType", "Custom Popcorn Mix");
  }, [hydrated, items, initialType, setValue]);

  const fulfillment = watch("fulfillment");

  const summaryText = useMemo(
    () =>
      items
        .map((it) => {
          const d = describeItem(it);
          return `• ${it.qty} × ${d.title}${d.lines.length ? ` — ${d.lines.join("; ")}` : ""}`;
        })
        .join("\n"),
    [items],
  );

  const onSubmit = handleSubmit(async (d) => {
    const ok = await submit({ ...d, items });
    if (ok) clear();
  });

  const v = getValues();
  const fallback = {
    subject: `New Kettle King Order Inquiry – ${v.fullName || "Customer"}`,
    body: [
      `Name: ${v.fullName ?? ""}`,
      `Phone: ${v.phone ?? ""} · Email: ${v.email ?? ""} · Prefers: ${v.contactMethod ?? ""}`,
      `City: ${v.city ?? ""}`,
      `Order type: ${v.orderType ?? ""} · ${v.fulfillment ?? ""}`,
      `Pickup: ${v.pickupDate ?? ""} ${v.pickupTime ?? ""} ${v.eventDate ? `· Event date ${v.eventDate}` : ""}`,
      "",
      "My bag:",
      summaryText || "(no items)",
      "",
      `Notes: ${v.instructions ?? ""}`,
    ].join("\n"),
  };

  if (state.status === "success") {
    return (
      <div className="mx-auto max-w-2xl">
        <FormStatus
          state={state}
          fallback={fallback}
          onReset={reset}
          successTitle="Thank you for creating something delicious with Kettle King!"
          successBody={
            <>
              <p>We&apos;ve received your request and will contact you to confirm availability, pricing, and pickup details.</p>
              <p className="mt-2 font-bold text-royal">Your order is pending confirmation.</p>
            </>
          }
        />
        <div className="mt-6">
          <CashAppNotice />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-8 lg:grid-cols-[1fr_420px]">
      <Honeypot register={register} />
      <div className="space-y-6">
        <fieldset className="card p-6">
          <legend className="sr-only">Customer information</legend>
          <h2 className="font-display text-2xl font-black">Your information</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" htmlFor="o-name" error={errors.fullName?.message} className="sm:col-span-2">
              <input id="o-name" autoComplete="name" className={fieldCls(errors.fullName)} {...register("fullName")} />
            </Field>
            <Field label="Phone Number" htmlFor="o-phone" error={errors.phone?.message}>
              <input id="o-phone" type="tel" inputMode="tel" autoComplete="tel" className={fieldCls(errors.phone)} {...register("phone")} />
            </Field>
            <Field label="Email Address" htmlFor="o-email" error={errors.email?.message}>
              <input id="o-email" type="email" inputMode="email" autoComplete="email" className={fieldCls(errors.email)} {...register("email")} />
            </Field>
            <Field label="Preferred Contact Method" htmlFor="o-method" error={errors.contactMethod?.message}>
              <select id="o-method" className="field" {...register("contactMethod")}>
                {contactMethods.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </Field>
            <Field label="City" htmlFor="o-city" error={errors.city?.message}>
              <input id="o-city" list="kk-cities" autoComplete="address-level2" className={fieldCls(errors.city)} {...register("city")} />
              <datalist id="kk-cities">
                {business.serviceArea.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
          </div>
        </fieldset>

        <fieldset className="card p-6">
          <legend className="sr-only">Order details</legend>
          <h2 className="font-display text-2xl font-black">Order details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Order Type" htmlFor="o-type" error={errors.orderType?.message} className="sm:col-span-2">
              <select id="o-type" className="field" {...register("orderType")}>
                {orderTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <p className="field-label">Fulfillment Preference</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {fulfillmentOptions.map((f) => (
                  <label key={f} className={cn("flex cursor-pointer items-center gap-2 rounded-2xl border-2 p-3 text-sm font-semibold transition", fulfillment === f ? "border-royal bg-royal/5" : "border-ink/10 bg-white hover:border-gold")}>
                    <input type="radio" value={f} className="accent-royal" {...register("fulfillment")} />
                    {f}
                  </label>
                ))}
              </div>
              {fulfillment === "Request Delivery Availability" && <p className="mt-2 text-xs text-caramel">Delivery isn&apos;t guaranteed — Kettle King will let you know if it&apos;s available for your area.</p>}
            </div>
            <Field label="Preferred Pickup Date" htmlFor="o-pdate" optional>
              <input id="o-pdate" type="date" className="field" {...register("pickupDate")} />
            </Field>
            <Field label="Preferred Pickup Time" htmlFor="o-ptime" optional>
              <input id="o-ptime" type="time" className="field" {...register("pickupTime")} />
            </Field>
            <Field label="Event Date (if applicable)" htmlFor="o-edate" optional>
              <input id="o-edate" type="date" className="field" {...register("eventDate")} />
            </Field>
            <Field label="Special Instructions" htmlFor="o-notes" optional className="sm:col-span-2">
              <textarea id="o-notes" rows={4} className="field" placeholder="Allergies, event details, packaging ideas, quantities for bulk orders…" {...register("instructions")} />
            </Field>
          </div>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between bg-ink px-5 py-4 text-cream">
            <p className="font-display text-xl font-black">Order summary</p>
            <ShoppingBag className="h-5 w-5 text-gold" />
          </div>
          <div className="p-5">
            {!hydrated ? (
              <p className="text-sm text-ink/60">Loading your bag…</p>
            ) : items.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-gold/50 p-5 text-center">
                <p className="font-semibold">Your bag is empty.</p>
                <p className="mt-1 text-sm text-ink/60">You can still send a general request (bulk, events, gifts) using the notes field — or add something first.</p>
                <Link href="/#flavors" className="btn-outline mt-3 !py-2 text-xs">
                  <Sparkles className="h-3.5 w-3.5" /> Browse flavors
                </Link>
              </div>
            ) : (
              <ul className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1">
                {items.map((it) => (
                  <BagLine key={it.id} item={it} compact />
                ))}
              </ul>
            )}
            {items.length > 0 && (
              <div className="mt-4">
                <BagTotals items={items} />
              </div>
            )}
            <div className="mt-4 space-y-3">
              <FormStatus state={state} fallback={fallback} successTitle="" successBody="" />
              <SubmitButton state={state} label="SEND MY ORDER REQUEST" />
              <p className="text-center text-xs text-ink/60">
                Custom mixes are subject to availability. Kettle King will confirm your order, pricing, and pickup arrangements before payment is required.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <CashAppNotice />
        </div>
      </aside>
    </form>
  );
}
