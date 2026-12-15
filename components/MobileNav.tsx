"use client";

import Link from "next/link";
import { House, MessageCircle, ShoppingBag, Sparkles, Wand } from "lucide-react";
import { useBag } from "./BagProvider";

export function MobileNav() {
  const { count, openBag, hydrated } = useBag();
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10.5px] font-semibold text-cream/85 active:text-champagne";
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden"
      aria-label="Quick navigation"
    >
      <div className="flex h-16 items-stretch">
        <Link href="/#home" className={item}>
          <House className="h-5 w-5" /> Home
        </Link>
        <Link href="/#flavors" className={item}>
          <Sparkles className="h-5 w-5" /> Flavors
        </Link>
        <Link href="/#build" className="-mt-5 flex flex-1 flex-col items-center justify-end gap-0.5 pb-2 text-[10.5px] font-bold text-champagne">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-royal text-cream shadow-royal ring-4 ring-ink">
            <Wand className="h-5 w-5" />
          </span>
          Build a Mix
        </Link>
        <button onClick={openBag} className={item} aria-label={`My bag, ${count} items`}>
          <span className="relative">
            <ShoppingBag className="h-5 w-5" />
            {hydrated && count > 0 && (
              <span className="absolute -top-2 -right-2.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-black text-ink">{count}</span>
            )}
          </span>
          My Bag
        </button>
        <Link href="/#contact" className={item}>
          <MessageCircle className="h-5 w-5" /> Contact
        </Link>
      </div>
    </nav>
  );
}
