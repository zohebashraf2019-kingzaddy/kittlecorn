"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MessageSquare, Phone } from "lucide-react";
import { business, links } from "@/data/business";
import type { SubmitState } from "./useInquiry";

export function fireConfetti() {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  import("canvas-confetti").then(({ default: confetti }) => {
    const colors = ["#C81016", "#EFB72C", "#FFD875", "#FFF5DF", "#760910"];
    confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 }, colors, scalar: 1.1 });
    setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors }), 200);
    setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors }), 350);
  });
}

/** Builds working mailto: and sms: links with the request prefilled. */
export function fallbackLinks(subject: string, body: string) {
  const smsBody = body.length > 900 ? body.slice(0, 900) + "…" : body;
  return {
    mail: `${links.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    // iOS uses "&body", Android accepts "?body" — "?&body" works on both.
    sms: `${links.sms}?&body=${encodeURIComponent(smsBody)}`,
  };
}

export function SubmitButton({ state, label, className = "btn-royal w-full !py-4 text-base" }: { state: SubmitState; label: string; className?: string }) {
  const busy = state.status === "submitting";
  return (
    <button type="submit" disabled={busy} className={className} data-pop aria-busy={busy}>
      {busy ? (
        <>
          <LoaderCircle className="h-5 w-5 animate-spin" /> Sending…
        </>
      ) : (
        label
      )}
    </button>
  );
}

export function FormStatus({
  state,
  successTitle,
  successBody,
  fallback,
  onReset,
}: {
  state: SubmitState;
  successTitle: string;
  successBody: React.ReactNode;
  fallback: { subject: string; body: string };
  onReset?: () => void;
}) {
  useEffect(() => {
    if (state.status === "success") fireConfetti();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[28px] border-2 border-gold bg-popcorn p-8 text-center shadow-soft" role="status">
        <CircleCheck className="mx-auto h-14 w-14 text-royal" />
        <h3 className="mt-3 font-display text-3xl font-black">{successTitle}</h3>
        <div className="mx-auto mt-3 max-w-md text-ink/75">{successBody}</div>
        <p className="mt-4 inline-block rounded-full bg-cream px-4 py-2 text-sm font-bold">
          Reference: <span className="text-royal">{state.reference}</span>
        </p>
        {state.acknowledged && <p className="mt-2 text-xs text-ink/60">A confirmation email is on its way to you.</p>}
        {onReset && (
          <button onClick={onReset} className="btn-outline mx-auto mt-6 flex">
            Send another
          </button>
        )}
      </motion.div>
    );
  }

  if (state.status === "not_configured" || state.status === "error") {
    const l = fallbackLinks(fallback.subject, fallback.body);
    return (
      <div className="rounded-2xl border-2 border-royal/30 bg-royal/5 p-5" role="alert">
        <p className="flex items-start gap-2 font-semibold text-royal">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          {state.status === "not_configured"
            ? "Online sending isn't switched on yet — your request was NOT sent. Use one of these one-tap options instead (your details are already filled in):"
            : state.message}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 [&>a]:min-w-[150px] [&>a]:flex-1 [&>a]:!py-3">
          <a href={l.mail} className="btn bg-ink text-cream hover:bg-burgundy">
            <Mail className="h-4 w-4" /> Email request
          </a>
          <a href={l.sms} className="btn bg-gold text-ink">
            <MessageSquare className="h-4 w-4" /> Text request
          </a>
          <a href={links.tel} className="btn-outline">
            <Phone className="h-4 w-4" /> {business.phoneDisplay}
          </a>
        </div>
      </div>
    );
  }
  return null;
}

/** Hidden honeypot field — real visitors never see or fill it. */
export function Honeypot({ register }: { register: (name: "website") => object }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </label>
    </div>
  );
}
