"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { useBag } from "./BagProvider";

export function Toasts() {
  const { toasts, openBag } = useBag();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] flex flex-col items-center gap-2 px-4 lg:bottom-8" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-gold/60 bg-ink py-2.5 pr-2.5 pl-4 text-sm font-semibold text-cream shadow-2xl"
          >
            <CircleCheck className="h-5 w-5 text-gold" />
            {t.message}
            <button onClick={openBag} className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
              View bag
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
