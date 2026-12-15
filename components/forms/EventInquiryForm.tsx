"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { eventInquirySchema, type EventInquiry } from "@/lib/schemas";
import { eventTypes } from "@/data/events";
import { Field, fieldCls } from "./Field";
import { FormStatus, Honeypot, SubmitButton } from "./FormStatus";
import { useInquiry } from "./useInquiry";

export function EventInquiryForm() {
  const { state, submit, reset } = useInquiry("/api/event-inquiry");
  const {
    register,
    handleSubmit,
    getValues,
    reset: resetForm,
    formState: { errors },
  } = useForm<EventInquiry>({ resolver: zodResolver(eventInquirySchema), defaultValues: { eventType: "" } });

  const onSubmit = handleSubmit(async (d) => {
    if (await submit(d)) resetForm();
  });

  const v = getValues();
  const fallback = {
    subject: `Event Invitation – ${v.eventName || "Our Event"}`,
    body: [
      `Event: ${v.eventName ?? ""} (${v.eventType ?? ""})`,
      `Location: ${v.location ?? ""}`,
      `Date: ${v.eventDate ?? ""} ${v.startTime ?? ""}–${v.endTime ?? ""}`,
      `Expected attendance: ${v.attendance ?? ""}`,
      `Contact: ${v.contactName ?? ""} · ${v.phone ?? ""} · ${v.email ?? ""}`,
      `Details: ${v.details ?? ""}`,
    ].join("\n"),
  };

  if (state.status === "success")
    return <FormStatus state={state} fallback={fallback} onReset={reset} successTitle="Invitation sent!" successBody="Thanks for thinking of Kettle King. We'll check availability and get back to you soon." />;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
      <Honeypot register={register} />
      <Field label="Event Name" htmlFor="e-name" error={errors.eventName?.message}>
        <input id="e-name" className={fieldCls(errors.eventName)} {...register("eventName")} />
      </Field>
      <Field label="Event Type" htmlFor="e-type" error={errors.eventType?.message}>
        <select id="e-type" className={fieldCls(errors.eventType)} {...register("eventType")}>
          <option value="">Choose one…</option>
          {eventTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="Event Location" htmlFor="e-loc" error={errors.location?.message} className="sm:col-span-2">
        <input id="e-loc" className={fieldCls(errors.location)} placeholder="Venue and city" {...register("location")} />
      </Field>
      <Field label="Event Date" htmlFor="e-date" error={errors.eventDate?.message}>
        <input id="e-date" type="date" className={fieldCls(errors.eventDate)} {...register("eventDate")} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Start Time" htmlFor="e-start" optional>
          <input id="e-start" type="time" className="field" {...register("startTime")} />
        </Field>
        <Field label="End Time" htmlFor="e-end" optional>
          <input id="e-end" type="time" className="field" {...register("endTime")} />
        </Field>
      </div>
      <Field label="Expected Attendance" htmlFor="e-att" optional>
        <input id="e-att" inputMode="numeric" className="field" {...register("attendance")} />
      </Field>
      <Field label="Contact Name" htmlFor="e-contact" error={errors.contactName?.message}>
        <input id="e-contact" autoComplete="name" className={fieldCls(errors.contactName)} {...register("contactName")} />
      </Field>
      <Field label="Phone" htmlFor="e-phone" error={errors.phone?.message}>
        <input id="e-phone" type="tel" inputMode="tel" autoComplete="tel" className={fieldCls(errors.phone)} {...register("phone")} />
      </Field>
      <Field label="Email" htmlFor="e-email" error={errors.email?.message}>
        <input id="e-email" type="email" inputMode="email" autoComplete="email" className={fieldCls(errors.email)} {...register("email")} />
      </Field>
      <Field label="Additional Details" htmlFor="e-details" optional className="sm:col-span-2">
        <textarea id="e-details" rows={3} className="field" {...register("details")} />
      </Field>
      <div className="sm:col-span-2">
        <FormStatus state={state} fallback={fallback} successTitle="" successBody="" />
      </div>
      <div className="sm:col-span-2">
        <SubmitButton state={state} label="INVITE KETTLE KING" />
      </div>
    </form>
  );
}
