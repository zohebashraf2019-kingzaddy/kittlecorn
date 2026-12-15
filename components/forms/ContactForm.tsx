"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInquiry } from "@/lib/schemas";
import { Field, fieldCls } from "./Field";
import { FormStatus, Honeypot, SubmitButton } from "./FormStatus";
import { useInquiry } from "./useInquiry";

export function ContactForm() {
  const { state, submit, reset } = useInquiry("/api/contact");
  const {
    register,
    handleSubmit,
    getValues,
    reset: resetForm,
    formState: { errors },
  } = useForm<ContactInquiry>({ resolver: zodResolver(contactSchema) });

  const onSubmit = handleSubmit(async (d) => {
    if (await submit(d)) resetForm();
  });

  const v = getValues();
  const fallback = {
    subject: v.subject || "Question for Kettle King",
    body: `${v.message ?? ""}\n\n— ${v.name ?? ""} ${v.phone ? `· ${v.phone}` : ""}`,
  };

  if (state.status === "success")
    return <FormStatus state={state} fallback={fallback} onReset={reset} successTitle="Message sent!" successBody="Thanks for reaching out — Kettle King will get back to you soon." />;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
      <Honeypot register={register} />
      <Field label="Name" htmlFor="c-name" error={errors.name?.message}>
        <input id="c-name" autoComplete="name" className={fieldCls(errors.name)} {...register("name")} />
      </Field>
      <Field label="Email" htmlFor="c-email" error={errors.email?.message}>
        <input id="c-email" type="email" inputMode="email" autoComplete="email" className={fieldCls(errors.email)} {...register("email")} />
      </Field>
      <Field label="Phone" htmlFor="c-phone" optional>
        <input id="c-phone" type="tel" inputMode="tel" autoComplete="tel" className="field" {...register("phone")} />
      </Field>
      <Field label="Subject" htmlFor="c-subject" error={errors.subject?.message}>
        <input id="c-subject" className={fieldCls(errors.subject)} placeholder="Custom flavor idea, event, question…" {...register("subject")} />
      </Field>
      <Field label="Message" htmlFor="c-msg" error={errors.message?.message} className="sm:col-span-2">
        <textarea id="c-msg" rows={4} className={fieldCls(errors.message)} {...register("message")} />
      </Field>
      <div className="sm:col-span-2">
        <FormStatus state={state} fallback={fallback} successTitle="" successBody="" />
      </div>
      <div className="sm:col-span-2">
        <SubmitButton state={state} label="SEND MESSAGE" />
      </div>
    </form>
  );
}
