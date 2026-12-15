"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { CrownIcon } from "./icons";

export function Reveal({ children, className, delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "", className)}>
      {eyebrow && (
        <p className={cn("eyebrow", align === "center" && "justify-center", light && "!text-champagne")}>
          <CrownIcon className="h-3.5 w-5" />
          {eyebrow}
        </p>
      )}
      <h2 className={cn("section-title mt-3", light && "!text-cream")}>{title}</h2>
      {sub && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-cream/80" : "text-ink/70")}>{sub}</p>}
    </Reveal>
  );
}

export function HeatMeter({ heat, className }: { heat: number; className?: string }) {
  if (!heat) return null;
  const label = ["No heat", "Mild", "Medium", "Hot"][heat];
  return (
    <span className={cn("chip border-royal/30 bg-royal/5 text-royal", className)} title={`Heat guide: ${label}`}>
      {Array.from({ length: 3 }).map((_, i) => (
        <span key={i} className={cn("text-[11px] leading-none", i < heat ? "opacity-100" : "opacity-25")} aria-hidden="true">
          🌶
        </span>
      ))}
      <span className="sr-only sm:not-sr-only">{label}</span>
    </span>
  );
}

export function QtyStepper({ value, onChange, min = 1, max = 99, label = "Quantity" }: { value: number; onChange: (v: number) => void; min?: number; max?: number; label?: string }) {
  return (
    <div className="flex items-center rounded-full border border-ink/15 bg-white" role="group" aria-label={label}>
      <button type="button" className="grid h-9 w-9 place-items-center text-lg font-bold disabled:opacity-30" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease">
        −
      </button>
      <span className="w-8 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className="grid h-9 w-9 place-items-center text-lg font-bold disabled:opacity-30" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase">
        +
      </button>
    </div>
  );
}

export function Modal({ open, onClose, children, label, className }: { open: boolean; onClose: () => void; children: ReactNode; label: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open || !mounted) return null;
  return createPortal(
    <div className="fixed inset-0 z-[90] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={label}>
      <motion.div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className={cn("relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-popcorn shadow-2xl", className)}
      >
        {children}
      </motion.div>
    </div>,
    document.body,
  );
}
