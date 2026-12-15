"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { fundraising } from "@/data/fundraisers";
import { cn } from "@/lib/utils";

export function AnimatedNumber({ value, prefix = "", decimals = 0, className }: { value: number; prefix?: string; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(0);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    const fmt = (n: number) => prefix + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    if (reduce) {
      el.textContent = fmt(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.9,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => (el.textContent = fmt(v)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, inView, prefix, decimals, reduce]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}0
    </span>
  );
}

function NumberInput({ id, label, value, onChange, min, max, step = 1, prefix, hint }: { id: string; label: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; prefix?: string; hint?: string }) {
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="font-gazette text-lg font-bold">
          {label}
        </label>
        <div className="flex items-center rounded-xl border-2 border-ink bg-[#fffaf0] px-3 py-1.5">
          {prefix && <span className="font-bold">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={Number.isFinite(value) ? value : ""}
            onChange={(e) => onChange(Math.max(0, Math.min(max, Number(e.target.value) || 0)))}
            className="w-20 bg-transparent text-right font-bold outline-none"
          />
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="kk-range mt-3 w-full"
        style={{ ["--track" as string]: "#171310", ["--val" as string]: `${((value - min) / (max - min)) * 100}%` }}
        aria-label={label}
      />
      {hint && <p className="mt-1 text-xs italic text-ink/60">{hint}</p>}
    </div>
  );
}

export function FundraisingCalculator() {
  const d = fundraising.calculatorDefaults;
  const [participants, setParticipants] = useState<number>(d.participants);
  const [bags, setBags] = useState<number>(d.bagsPerParticipant);
  const [price, setPrice] = useState<number>(d.examplePricePerBag);

  const totalBags = participants * bags;
  const totalSales = totalBags * price;
  const earnings = totalSales * fundraising.profitShare;
  const pct = Math.round(fundraising.profitShare * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-7">
        <NumberInput id="calc-p" label="Number of Participants" value={participants} onChange={setParticipants} min={1} max={500} />
        <NumberInput id="calc-b" label="Bags Sold Per Participant" value={bags} onChange={setBags} min={1} max={100} />
        <NumberInput
          id="calc-price"
          label="Selling Price Per Bag"
          value={price}
          onChange={setPrice}
          min={1}
          max={40}
          step={0.5}
          prefix="$"
          hint="Editable example only — your actual price per bag is confirmed with Kettle King."
        />
      </div>

      <div className="rounded-[24px] border-[3px] border-ink bg-[#fffaf0] p-6 shadow-[8px_8px_0_#171310]">
        <p className="text-center font-oldstyle text-xs font-bold tracking-[0.3em] uppercase">Your Estimated Results</p>
        <div className="mt-4 grid grid-cols-2 gap-4 border-y-2 border-ink py-4 text-center">
          <div>
            <p className="font-gazette text-4xl font-black">
              <AnimatedNumber value={totalBags} />
            </p>
            <p className="text-xs font-bold tracking-wider uppercase">Total Bags Sold</p>
          </div>
          <div className="border-l-2 border-ink">
            <p className="font-gazette text-4xl font-black">
              <AnimatedNumber value={totalSales} prefix="$" decimals={totalSales % 1 ? 2 : 0} />
            </p>
            <p className="text-xs font-bold tracking-wider uppercase">Total Sales</p>
          </div>
        </div>
        <div className="mt-5 text-center">
          <p className="text-xs font-bold tracking-wider uppercase">Estimated Organization Earnings at {pct}%</p>
          <p className="mt-1 font-gazette text-6xl font-black text-royal sm:text-7xl">
            <AnimatedNumber value={earnings} prefix="$" decimals={earnings % 1 ? 2 : 0} />
          </p>
        </div>
        <div className="mt-6">
          <div className="flex h-8 overflow-hidden rounded-full border-2 border-ink bg-white">
            <motion.div className="flex h-full items-center justify-center bg-royal text-[11px] font-black text-cream" initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }}>
              YOUR GROUP {pct}%
            </motion.div>
            <div className="flex flex-1 items-center justify-center text-[11px] font-bold text-ink/70">Product &amp; preparation</div>
          </div>
          <p className="mt-3 text-center text-xs italic text-ink/60">
            Illustration only. Earnings are estimated at the flat {pct}% fundraiser share using your example inputs.
          </p>
        </div>
      </div>
    </div>
  );
}
