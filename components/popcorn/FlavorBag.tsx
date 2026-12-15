"use client";

import { useId, useMemo } from "react";
import { getFlavor } from "@/data/flavors";
import type { MixPart } from "@/lib/types";
import { hashString } from "@/lib/utils";
import { BagArt, bagSlots } from "./BagArt";
import { KernelDefs, KernelShape } from "./Kernel";

interface Props {
  flavorId?: string;
  parts?: MixPart[];
  sticker?: string;
  labelText?: string;
  labelBg?: string;
  labelRing?: string;
  labelInk?: string;
  darkMark?: boolean;
  className?: string;
}

/** Static illustrated bag for a single flavor or a fixed mix. */
export function FlavorBag({ flavorId, parts, sticker, className, ...label }: Props) {
  const rid = useId().replace(/:/g, "");
  const mix = useMemo<MixPart[]>(() => parts ?? (flavorId ? [{ flavorId, pct: 100 }] : []), [parts, flavorId]);
  const key = mix.map((p) => p.flavorId + p.pct).join("|");
  const slots = useMemo(() => bagSlots(hashString(key) % 9973), [key]);

  const assigned = useMemo(() => {
    const out: { slot: (typeof slots)[number]; flavorId: string }[] = [];
    let i = 0;
    mix.forEach((p, idx) => {
      const n = idx === mix.length - 1 ? slots.length - i : Math.round((p.pct / 100) * slots.length);
      for (let k = 0; k < n && i < slots.length; k++) out.push({ slot: slots[i++], flavorId: p.flavorId });
    });
    // paint back-to-front so lower kernels sit behind upper ones
    return out.reverse();
  }, [mix, slots]);

  const name = sticker ?? (flavorId ? getFlavor(flavorId)?.name : undefined);

  return (
    <BagArt
      id={rid}
      className={className}
      sticker={name}
      defs={<KernelDefs id={rid} />}
      {...label}
      kernels={assigned.map(({ slot, flavorId: fid }, i) => {
        const v = getFlavor(fid)?.visual;
        if (!v) return null;
        return (
          <g key={i} transform={`translate(${slot.x.toFixed(1)} ${slot.y.toFixed(1)})`}>
            <KernelShape defsId={rid} visual={v} seed={slot.seed} size={slot.s} />
          </g>
        );
      })}
    />
  );
}

/** Small circular "sample" of popcorn — used for flavor pickers and concepts. */
export function KernelSample({ flavorId, className }: { flavorId: string; className?: string }) {
  const rid = useId().replace(/:/g, "");
  const v = getFlavor(flavorId)?.visual;
  const spots = useMemo(() => {
    const base = hashString(flavorId);
    const pts = [
      [50, 58, 17], [30, 44, 14], [70, 42, 14], [50, 30, 13], [28, 68, 13], [72, 68, 13], [50, 78, 12], [38, 22, 10], [64, 22, 10],
    ];
    return pts.map(([x, y, s], i) => ({ x, y, s, seed: base + i * 131 })).reverse();
  }, [flavorId]);
  if (!v) return null;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <KernelDefs id={rid} />
      {spots.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <KernelShape defsId={rid} visual={v} seed={p.seed} size={p.s * 0.85} />
        </g>
      ))}
    </svg>
  );
}

/** A single decorative kernel (hero floaters, bursts). */
export function SingleKernel({ flavorId = "classic-kettle", seed = 1, className, size }: { flavorId?: string; seed?: number; className?: string; size?: number }) {
  const rid = useId().replace(/:/g, "");
  const v = getFlavor(flavorId)?.visual;
  if (!v) return null;
  return (
    <svg viewBox="-16 -16 32 32" className={className} width={size} height={size} aria-hidden="true">
      <KernelDefs id={rid} />
      <KernelShape defsId={rid} visual={v} seed={seed} size={11} />
    </svg>
  );
}
