"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Minus, Pencil, Plus, ShoppingBag as BagIcon, Trash2, X } from "lucide-react";
import { useBag } from "./BagProvider";
import { FlavorBag } from "./popcorn/FlavorBag";
import { bagTotals, describeItem, labelColor, money, unitPrice } from "@/lib/utils";
import type { BagItem } from "@/lib/types";
import { activePaymentProviders } from "@/lib/payments";
import { CashAppIcon } from "./icons";

export function ItemThumb({ item, className = "h-20 w-16" }: { item: BagItem; className?: string }) {
  if (item.kind === "flavor") return <FlavorBag flavorId={item.flavorId} className={className} />;
  if (item.kind === "mix") {
    const c = labelColor(item.labelColor);
    return <FlavorBag parts={item.parts} sticker="Custom" labelText={item.name || "Royal Mix"} labelBg={c.bg} labelRing={c.ring} labelInk={c.ink} darkMark={c.id !== "black"} className={className} />;
  }
  return (
    <span className={`grid place-items-center rounded-2xl bg-royal text-cream ${className}`}>
      <Gift className="h-7 w-7" />
    </span>
  );
}

export function BagLine({ item, compact = false }: { item: BagItem; compact?: boolean }) {
  const { setQty, removeItem, editMix, editGift } = useBag();
  const { title, lines } = describeItem(item);
  const price = unitPrice(item);
  return (
    <li className="flex gap-3 rounded-2xl border border-gold/25 bg-white/70 p-3">
      <ItemThumb item={item} className={compact ? "h-16 w-12 shrink-0" : "h-20 w-16 shrink-0"} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-display text-base leading-tight font-black">{title}</p>
            <p className="text-[11px] font-bold tracking-wider text-caramel uppercase">
              {item.kind === "mix" ? "Custom mix" : item.kind === "giftbox" ? "Gift box" : "Flavor"}
            </p>
          </div>
          <button onClick={() => removeItem(item.id)} className="rounded-full p-1.5 text-ink/50 hover:bg-royal/10 hover:text-royal" aria-label={`Remove ${title}`}>
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        {lines.map((l, i) => (
          <p key={i} className="mt-0.5 text-xs leading-snug text-ink/70">
            {l}
          </p>
        ))}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center rounded-full border border-ink/15 bg-white">
            <button className="grid h-8 w-8 place-items-center" onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease quantity">
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-bold" aria-live="polite">
              {item.qty}
            </span>
            <button className="grid h-8 w-8 place-items-center" onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase quantity">
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            {item.kind === "mix" && (
              <button onClick={() => editMix(item)} className="chip border-ink/15 text-ink hover:border-gold">
                <Pencil className="h-3 w-3" /> Edit
              </button>
            )}
            {item.kind === "giftbox" && (
              <button onClick={() => editGift(item)} className="chip border-ink/15 text-ink hover:border-gold">
                <Pencil className="h-3 w-3" /> Edit
              </button>
            )}
            <span className="text-right text-xs font-bold text-ink">
              {price == null ? <span className="font-semibold text-caramel">Price confirmed upon request</span> : money(price * item.qty)}
            </span>
          </div>
        </div>
      </div>
    </li>
  );
}

export function BagTotals({ items }: { items: BagItem[] }) {
  const t = bagTotals(items);
  return (
    <div className="rounded-2xl bg-cream p-4 text-sm">
      <div className="flex justify-between">
        <span>Items</span>
        <span className="font-bold">{t.count}</span>
      </div>
      {t.confirmed > 0 && (
        <div className="mt-1 flex justify-between">
          <span>Confirmed-price items</span>
          <span className="font-bold">{money(t.confirmed)}</span>
        </div>
      )}
      {t.unpriced > 0 && <p className="mt-1 text-xs text-caramel">{t.unpriced} item(s): price confirmed upon request.</p>}
      <p className="mt-2 text-xs text-ink/60">Final total confirmed by Kettle King before any payment.</p>
    </div>
  );
}

export function CashAppNotice() {
  return (
    <div className="rounded-2xl border border-[#00D64F]/40 bg-[#00D64F]/5 p-4">
      {activePaymentProviders.map((p) => (
        <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#00D64F] text-white hover:brightness-95">
          <CashAppIcon className="h-5 w-5" /> {p.label}
        </a>
      ))}
      <p className="mt-2 text-center text-xs font-semibold text-ink/75">
        Please wait for Kettle King to confirm your order and total before submitting payment.
      </p>
    </div>
  );
}

export function ShoppingBag() {
  const { items, isOpen, closeBag, clear, hydrated } = useBag();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeBag();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeBag]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeBag} />
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-[61] flex w-full max-w-md flex-col bg-popcorn shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="My bag"
          >
            <div className="awning h-7 shrink-0" aria-hidden="true" />
            <div className="flex items-center justify-between border-b border-gold/30 px-5 py-4">
              <div>
                <p className="font-display text-2xl font-black">My Royal Bag</p>
                <p className="text-xs text-ink/60">Saved on this device</p>
              </div>
              <button onClick={closeBag} className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 hover:bg-ink hover:text-cream" aria-label="Close bag">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {!hydrated ? (
                <p className="py-10 text-center text-sm text-ink/60">Loading your bag…</p>
              ) : items.length === 0 ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-cream text-caramel">
                    <BagIcon className="h-9 w-9" />
                  </span>
                  <p className="mt-4 font-display text-xl font-black">Your bag is empty</p>
                  <p className="mt-1 max-w-xs text-sm text-ink/60">Every kernel deserves a crown. Pick a flavor or build your own royal mix.</p>
                  <div className="mt-6 flex flex-col gap-2">
                    <Link href="/#flavors" onClick={closeBag} className="btn-outline">
                      Explore flavors
                    </Link>
                    <Link href="/#build" onClick={closeBag} className="btn-royal">
                      Build your royal mix
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="flex flex-col gap-3">
                  {items.map((it) => (
                    <BagLine key={it.id} item={it} />
                  ))}
                </ul>
              )}
            </div>

            {hydrated && items.length > 0 && (
              <div className="space-y-3 border-t border-gold/30 bg-popcorn px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <BagTotals items={items} />
                <Link href="/order" onClick={closeBag} className="btn-royal w-full" data-pop>
                  SEND MY ORDER REQUEST
                </Link>
                <CashAppNotice />
                <button onClick={clear} className="w-full text-center text-xs font-semibold text-ink/50 underline-offset-2 hover:text-royal hover:underline">
                  Clear bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
