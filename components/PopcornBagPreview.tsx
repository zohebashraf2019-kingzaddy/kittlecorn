"use client";

import { useId, useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getFlavor } from "@/data/flavors";
import type { MixPart } from "@/lib/types";
import { hashString } from "@/lib/utils";
import { BagArt, bagSlots, WINDOW } from "./popcorn/BagArt";
import { KernelDefs, KernelShape } from "./popcorn/Kernel";

interface Props {
  parts: MixPart[];
  labelText: string;
  sticker: string;
  labelBg: string;
  labelRing: string;
  labelInk: string;
  darkMark: boolean;
  scale?: number;
  className?: string;
}

const SLOTS = bagSlots(4242, 7, 11);

/**
 * Interactive transparent gold bag. Kernels are layered bottom-up by flavor
 * share; when a flavor is added its kernels fall into the bag, and ratio
 * changes smoothly re-stack the layers. Lightweight SVG — no WebGL needed.
 */
export function PopcornBagPreview({ parts, labelText, sticker, labelBg, labelRing, labelInk, darkMark, scale = 1, className }: Props) {
  const rid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();

  const kernels = useMemo(() => {
    const out: { key: string; flavorId: string; x: number; y: number; s: number; seed: number; order: number }[] = [];
    let i = 0;
    parts.forEach((p, idx) => {
      const n = idx === parts.length - 1 ? SLOTS.length - i : Math.round((p.pct / 100) * SLOTS.length);
      for (let k = 0; k < n && i < SLOTS.length; k++) {
        const slot = SLOTS[i];
        out.push({ key: `${p.flavorId}-${k}`, flavorId: p.flavorId, x: slot.x, y: slot.y, s: slot.s, seed: hashString(`${p.flavorId}${k}`), order: i });
        i++;
      }
    });
    return out.sort((a, b) => b.order - a.order);
  }, [parts]);

  return (
    <motion.div className={className} animate={{ scale }} transition={{ type: "spring", stiffness: 120, damping: 16 }} style={{ transformOrigin: "50% 100%" }}>
      <BagArt
        id={rid}
        className="h-auto w-full"
        sticker={sticker}
        labelText={labelText}
        labelBg={labelBg}
        labelRing={labelRing}
        labelInk={labelInk}
        darkMark={darkMark}
        title={`${labelText} bag preview`}
        defs={<KernelDefs id={rid} />}
        kernels={
          <>
            {kernels.length === 0 && (
              <text x={100} y={WINDOW.y + WINDOW.h - 10} textAnchor="middle" fontSize="8.5" fill="#A85C24" fontWeight={700}>
                Pick a flavor to fill your bag
              </text>
            )}
            <AnimatePresence>
              {kernels.map((k) => {
                const v = getFlavor(k.flavorId)?.visual;
                if (!v) return null;
                return (
                  <motion.g
                    key={k.key}
                    initial={reduce ? { x: k.x, y: k.y, opacity: 0 } : { x: k.x + ((k.seed % 30) - 15), y: WINDOW.y - 60 - (k.seed % 80), opacity: 0, rotate: 0 }}
                    animate={{ x: k.x, y: k.y, opacity: 1, rotate: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: k.y + 10, scale: 0.4 }}
                    transition={
                      reduce
                        ? { duration: 0.2 }
                        : { type: "spring", stiffness: 90 + (k.seed % 60), damping: 13, mass: 0.8, delay: ((WINDOW.y + WINDOW.h - k.y) / WINDOW.h) * 0.35 + (k.seed % 10) * 0.012 }
                    }
                  >
                    <KernelShape defsId={rid} visual={v} seed={k.seed} size={k.s} />
                  </motion.g>
                );
              })}
            </AnimatePresence>
          </>
        }
      />
    </motion.div>
  );
}
