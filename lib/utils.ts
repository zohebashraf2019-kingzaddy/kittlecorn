import { getFlavor } from "@/data/flavors";
import { bagSizes, labelColors } from "@/data/settings";
import type { BagItem, MixPart } from "./types";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function uid(prefix = "id") {
  const r =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}_${r}`;
}

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: n % 1 ? 2 : 0 });

/** Deterministic PRNG so popcorn layouts don't jump between renders. */
export function seeded(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function hashString(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const flavorName = (id: string) => getFlavor(id)?.name ?? id;
export const sizeName = (id: string) => bagSizes.find((s) => s.id === id)?.name ?? id;
export const labelColor = (id: string) => labelColors.find((c) => c.id === id) ?? labelColors[0];

/* ───────── ratios: always keep the total at exactly 100 ───────── */

export function equalParts(ids: string[]): MixPart[] {
  if (!ids.length) return [];
  const base = Math.floor(100 / ids.length);
  let rem = 100 - base * ids.length;
  return ids.map((flavorId) => ({ flavorId, pct: base + (rem-- > 0 ? 1 : 0) }));
}

export function normalize(parts: MixPart[]): MixPart[] {
  if (!parts.length) return parts;
  const total = parts.reduce((a, p) => a + p.pct, 0);
  if (total <= 0) return equalParts(parts.map((p) => p.flavorId));
  const scaled = parts.map((p) => ({ ...p, pct: Math.round((p.pct / total) * 100) }));
  fixRemainder(scaled);
  return scaled;
}

function fixRemainder(parts: MixPart[]) {
  const diff = 100 - parts.reduce((a, p) => a + p.pct, 0);
  if (!diff) return;
  const idx = parts.reduce((best, p, i) => (p.pct > parts[best].pct ? i : best), 0);
  parts[idx].pct = Math.max(0, parts[idx].pct + diff);
}

/** Set one flavor's share and rebalance the others proportionally. */
export function setShare(parts: MixPart[], flavorId: string, value: number): MixPart[] {
  if (parts.length <= 1) return parts.map((p) => ({ ...p, pct: 100 }));
  const min = 5;
  const v = Math.min(100 - min * (parts.length - 1), Math.max(min, Math.round(value)));
  const others = parts.filter((p) => p.flavorId !== flavorId);
  const othersTotal = others.reduce((a, p) => a + p.pct, 0);
  const remaining = 100 - v;
  const next = parts.map((p) => {
    if (p.flavorId === flavorId) return { ...p, pct: v };
    const share = othersTotal > 0 ? p.pct / othersTotal : 1 / others.length;
    return { ...p, pct: Math.max(min, Math.round(remaining * share)) };
  });
  // correct rounding using the largest "other" part
  const diff = 100 - next.reduce((a, p) => a + p.pct, 0);
  if (diff) {
    let idx = -1;
    next.forEach((p, i) => {
      if (p.flavorId !== flavorId && (idx < 0 || p.pct > next[idx].pct)) idx = i;
    });
    if (idx >= 0) next[idx].pct += diff;
  }
  return next;
}

export function randomParts(ids: string[]): MixPart[] {
  const weights = ids.map(() => 1 + Math.random() * 4);
  const total = weights.reduce((a, b) => a + b, 0);
  const parts = ids.map((flavorId, i) => ({ flavorId, pct: Math.max(5, Math.round((weights[i] / total) * 100)) }));
  return normalize(parts);
}

/* ───────── pricing (only confirmed prices are ever shown) ───────── */

export function unitPrice(item: BagItem): number | null {
  if (item.kind === "giftbox") return item.unitPrice;
  if (item.kind === "flavor") return getFlavor(item.flavorId)?.price ?? null;
  const size = bagSizes.find((s) => s.id === item.sizeId);
  return size?.confirmed && size.price != null ? size.price : null;
}

export function bagTotals(items: BagItem[]) {
  let confirmed = 0;
  let unpriced = 0;
  let count = 0;
  for (const it of items) {
    const p = unitPrice(it);
    count += it.qty;
    if (p == null) unpriced += it.qty;
    else confirmed += p * it.qty;
  }
  return { confirmed, unpriced, count };
}

export function describeItem(item: BagItem): { title: string; lines: string[] } {
  if (item.kind === "flavor") {
    const f = getFlavor(item.flavorId);
    return {
      title: f?.name ?? item.flavorId,
      lines: [f?.collection === "test-kitchen" ? "Test Kitchen concept · availability on request" : f?.category ?? ""].filter(Boolean),
    };
  }
  if (item.kind === "giftbox") {
    return {
      title: "Christmas Gift Box · 3 Bags",
      lines: [
        item.flavorIds.map((id, i) => `Bag ${i + 1}: ${flavorName(id)}`).join(" · "),
        item.recipient ? `For: ${item.recipient}` : "",
        item.message ? `Message: “${item.message}”` : "",
        item.pickupDate ? `Requested pickup: ${item.pickupDate}` : "",
      ].filter(Boolean),
    };
  }
  const isBundle = item.experience === "bundle";
  return {
    title: item.name || "Custom Royal Mix",
    lines: [
      isBundle
        ? `Variety bundle: ${item.parts.map((p) => flavorName(p.flavorId)).join(", ")}`
        : item.parts.map((p) => `${p.pct}% ${flavorName(p.flavorId)}`).join(" · "),
      `${sizeName(item.sizeId)} · ${item.packaging} · ${labelColor(item.labelColor).name} label`,
      [item.sweetness && `Sweetness: ${item.sweetness}`, item.spice && `Spice: ${item.spice}`, item.seasoning && `Seasoning: ${item.seasoning}`]
        .filter(Boolean)
        .join(" · "),
      item.notes ? `Notes: ${item.notes}` : "",
    ].filter(Boolean),
  };
}
