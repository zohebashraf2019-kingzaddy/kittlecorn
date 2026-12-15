"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { fundraiserSchema, type FundraiserInquiry } from "@/lib/schemas";
import { fundraising } from "@/data/fundraisers";
import { Field, fieldCls } from "./Field";
import { FormStatus, Honeypot, SubmitButton } from "./FormStatus";
import { useInquiry } from "./useInquiry";

export function FundraiserForm() {
  const { state, submit, reset } = useInquiry("/api/fundraiser");
  const {
    register,
    handleSubmit,
    getValues,
    reset: resetForm,
    formState: { errors },
  } = useForm<FundraiserInquiry>({ resolver: zodResolver(fundraiserSchema), defaultValues: { orgType: "" } });

  const onSubmit = handleSubmit(async (d) => {
    const ok = await submit(d);
    if (ok) resetForm();
  });

  const v = getValues();
  const fallback = {
    subject: `Fundraiser Inquiry – ${v.organization || "My Organization"}`,
    body: [
      `Organization: ${v.organization ?? ""}`,
      `Type: ${v.orgType ?? ""}`,
      `Contact: ${v.contactName ?? ""}`,
      `Phone: ${v.phone ?? ""}`,
      `Email: ${v.email ?? ""}`,
      `Participants: ${v.participants ?? ""}`,
      `Goal: ${v.goal ?? ""}`,
      `Dates: ${v.startDate ?? ""} to ${v.endDate ?? ""}`,
      `Details: ${v.details ?? ""}`,
    ].join("\n"),
  };

  if (state.status === "success")
    return (
      <FormStatus
        state={state}
        fallback={fallback}
        onReset={reset}
        successTitle="Let's pop with a purpose!"
        successBody="Your fundraiser request was sent to Kettle King. We'll reach out soon to plan flavors, timing, and how your group earns 45% of every bag sold."
      />
    );

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
      <Honeypot register={register} />
      <Field label="Organization Name" htmlFor="f-org" error={errors.organization?.message} className="sm:col-span-2">
        <input id="f-org" className={fieldCls(errors.organization)} autoComplete="organization" {...register("organization")} />
      </Field>
      <Field label="Contact Person" htmlFor="f-contact" error={errors.contactName?.message}>
        <input id="f-contact" className={fieldCls(errors.contactName)} autoComplete="name" {...register("contactName")} />
      </Field>
      <Field label="Organization Type" htmlFor="f-type" error={errors.orgType?.message}>
        <select id="f-type" className={fieldCls(errors.orgType)} {...register("orgType")}>
          <option value="">Choose one…</option>
          {fundraising.organizations.map((o) => (
            <option key={o}>{o}</option>
          ))}
          <option>Other</option>
        </select>
      </Field>
      <Field label="Email Address" htmlFor="f-email" error={errors.email?.message}>
        <input id="f-email" type="email" inputMode="email" autoComplete="email" className={fieldCls(errors.email)} {...register("email")} />
      </Field>
      <Field label="Phone Number" htmlFor="f-phone" error={errors.phone?.message}>
        <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" className={fieldCls(errors.phone)} {...register("phone")} />
      </Field>
      <Field label="Estimated Number of Participants" htmlFor="f-part" optional>
        <input id="f-part" inputMode="numeric" className="field" {...register("participants")} />
      </Field>
      <Field label="Fundraising Goal" htmlFor="f-goal" optional>
        <input id="f-goal" className="field" placeholder="e.g. $2,000 for new uniforms" {...register("goal")} />
      </Field>
      <Field label="Preferred Start Date" htmlFor="f-start" optional>
        <input id="f-start" type="date" className="field" {...register("startDate")} />
      </Field>
      <Field label="Preferred End Date" htmlFor="f-end" optional>
        <input id="f-end" type="date" className="field" {...register("endDate")} />
      </Field>
      <Field label="Additional Information" htmlFor="f-details" optional className="sm:col-span-2">
        <textarea id="f-details" rows={4} className="field" {...register("details")} />
      </Field>
      <div className="sm:col-span-2">
        <FormStatus state={state} fallback={fallback} successTitle="" successBody="" />
      </div>
      <div className="sm:col-span-2">
        <SubmitButton state={state} label="START YOUR FUNDRAISER" />
      </div>
    </form>
  );
}
