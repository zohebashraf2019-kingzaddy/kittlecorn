import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import type { z } from "zod";
import { business } from "@/data/business";

/* ─────────────── rate limiting (per IP, per route) ───────────────
 * In-memory sliding window. On Vercel this protects each warm instance;
 * for stricter global limits plug in Upstash/Vercel KV here.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
const recentKeys = new Map<string, { ref: string; at: number }>();

export function rateLimited(key: string, max = MAX_PER_WINDOW) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= max) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return false;
}

export function clientIp(req: NextRequest) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function referenceNumber(prefix = "KK") {
  const d = new Date();
  const stamp = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(d)
    .replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

export function laTimestamp() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "full",
    timeStyle: "short",
  }).format(new Date());
}

export const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/* ─────────────── email layout ─────────────── */

export function row(label: string, value: unknown) {
  if (value === undefined || value === null || value === "") return "";
  return `<tr><td style="padding:6px 12px 6px 0;color:#760910;font-weight:600;vertical-align:top;white-space:nowrap">${esc(label)}</td><td style="padding:6px 0;color:#171310">${esc(value)}</td></tr>`;
}

export function section(title: string, inner: string) {
  if (!inner.trim()) return "";
  return `<h2 style="font-family:Georgia,serif;color:#C81016;font-size:18px;margin:24px 0 8px;border-bottom:2px solid #EFB72C;padding-bottom:4px">${esc(title)}</h2>${inner}`;
}

export function table(rows: string) {
  return `<table role="presentation" style="border-collapse:collapse;font-size:14px;line-height:1.5">${rows}</table>`;
}

export function layout(title: string, body: string, footer = "") {
  return `<!doctype html><html><body style="margin:0;background:#FFF5DF;font-family:Helvetica,Arial,sans-serif">
<div style="max-width:640px;margin:0 auto;padding:24px">
  <div style="background:#C81016;border-radius:16px 16px 0 0;padding:20px 24px;color:#FFF5DF">
    <div style="font-family:Georgia,serif;font-size:22px;font-weight:bold">👑 ${esc(business.name)}</div>
    <div style="color:#FFD875;font-size:13px;margin-top:4px">${esc(business.tagline)}</div>
  </div>
  <div style="background:#FFFCF5;border:1px solid #EFB72C;border-top:0;border-radius:0 0 16px 16px;padding:24px">
    <h1 style="font-family:Georgia,serif;font-size:22px;color:#171310;margin:0 0 8px">${esc(title)}</h1>
    ${body}
  </div>
  <p style="color:#A85C24;font-size:12px;text-align:center;margin-top:16px">${footer || `${esc(business.location)} · ${esc(business.phoneDisplay)} · ${esc(business.email)}`}</p>
</div></body></html>`;
}

/* ─────────────── generic handler ─────────────── */

interface HandlerConfig<T> {
  schema: z.ZodType<T>;
  kind: string;
  refPrefix: string;
  subject: (data: T) => string;
  ownerHtml: (data: T, ref: string, submittedAt: string) => string;
  replyTo: (data: T) => string;
  customer?: (data: T, ref: string) => { to: string; subject: string; html: string };
}

export function createInquiryHandler<T extends { website?: string; startedAt?: number; idempotencyKey?: string }>(
  cfg: HandlerConfig<T>,
) {
  return async function POST(req: NextRequest) {
    const ip = clientIp(req);

    let json: unknown;
    try {
      json = await req.json();
    } catch {
      return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
    }

    const parsed = cfg.schema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "validation", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) },
        { status: 422 },
      );
    }
    const data = parsed.data;

    // Honeypot + "too fast to be human" check. Pretend success-shaped rejection is avoided:
    // bots get a generic 400 and humans never trip this.
    if (data.website || (data.startedAt && Date.now() - data.startedAt < 2500)) {
      return NextResponse.json({ ok: false, error: "spam_detected" }, { status: 400 });
    }

    // Duplicate submission prevention (same idempotency key → same reference)
    if (data.idempotencyKey) {
      const seen = recentKeys.get(data.idempotencyKey);
      if (seen && Date.now() - seen.at < 30 * 60 * 1000) {
        return NextResponse.json({ ok: true, reference: seen.ref, duplicate: true });
      }
    }

    if (rateLimited(`${cfg.kind}:${ip}`)) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const owner = process.env.OWNER_EMAIL || business.email;
    if (!apiKey || !from) {
      return NextResponse.json({ ok: false, error: "email_not_configured" }, { status: 503 });
    }

    const ref = referenceNumber(cfg.refPrefix);
    const submittedAt = laTimestamp();
    const resend = new Resend(apiKey);

    try {
      const { error } = await resend.emails.send({
        from,
        to: [owner],
        replyTo: cfg.replyTo(data),
        subject: cfg.subject(data),
        html: cfg.ownerHtml(data, ref, submittedAt),
      });
      if (error) {
        console.error(`[${cfg.kind}] resend error`, error);
        return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
      }
    } catch (e) {
      console.error(`[${cfg.kind}] send exception`, e);
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }

    if (data.idempotencyKey) recentKeys.set(data.idempotencyKey, { ref, at: Date.now() });
    if (recentKeys.size > 2000) recentKeys.clear();

    // Acknowledgment to the customer (best effort — owner email already succeeded)
    let acknowledged = false;
    if (cfg.customer) {
      try {
        const c = cfg.customer(data, ref);
        const { error } = await resend.emails.send({ from, to: [c.to], replyTo: owner, subject: c.subject, html: c.html });
        acknowledged = !error;
      } catch {
        acknowledged = false;
      }
    }

    return NextResponse.json({ ok: true, reference: ref, acknowledged });
  };
}
