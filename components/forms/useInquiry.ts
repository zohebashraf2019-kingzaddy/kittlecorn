"use client";

import { useCallback, useRef, useState } from "react";

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference: string; acknowledged?: boolean }
  | { status: "not_configured" }
  | { status: "error"; message: string };

function newKey() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

/**
 * Posts an inquiry to an API route. Success is ONLY reported when the server
 * confirms the email service accepted the message.
 */
export function useInquiry(endpoint: string) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const startedAt = useRef<number>(Date.now());
  const key = useRef<string>(newKey());
  const inFlight = useRef(false);

  const submit = useCallback(
    async (payload: Record<string, unknown>) => {
      if (inFlight.current) return; // duplicate submission guard
      inFlight.current = true;
      setState({ status: "submitting" });
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, startedAt: startedAt.current, idempotencyKey: key.current }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok && data.reference) {
          setState({ status: "success", reference: data.reference, acknowledged: data.acknowledged });
          key.current = newKey();
          return true;
        }
        if (res.status === 503 || data.error === "email_not_configured") {
          setState({ status: "not_configured" });
        } else if (res.status === 429) {
          setState({ status: "error", message: "Too many requests from this device. Please wait a few minutes or call/text us directly." });
        } else if (res.status === 422) {
          setState({ status: "error", message: data.issues?.[0]?.message ?? "Please check the form and try again." });
        } else if (data.error === "spam_detected") {
          setState({ status: "error", message: "That was a little too quick! Please wait a moment and try again." });
        } else {
          setState({ status: "error", message: "We couldn't send your request right now. Please try again, or reach us by phone, text, or email." });
        }
        return false;
      } catch {
        setState({ status: "error", message: "Network error — please check your connection and try again." });
        return false;
      } finally {
        inFlight.current = false;
      }
    },
    [endpoint],
  );

  const reset = useCallback(() => {
    setState({ status: "idle" });
    startedAt.current = Date.now();
  }, []);

  return { state, submit, reset };
}
