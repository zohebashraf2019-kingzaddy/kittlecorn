import { bagPricing, getFlavor } from "@/data/flavors";
import type { BagItem } from "./types";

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

/* ───────── pricing (only confirmed prices are ever shown) ───────── */

export function unitPrice(item: BagItem): number | null {
  return getFlavor(item.flavorId)?.price ?? null;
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
  const f = getFlavor(item.flavorId);
  return { title: f?.name ?? item.flavorId, lines: f ? [`${f.category} · ${bagPricing.size}`] : [] };
}
