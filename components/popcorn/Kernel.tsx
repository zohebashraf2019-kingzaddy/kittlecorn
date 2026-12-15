import type { FlavorVisual } from "@/data/flavors";
import { seeded } from "@/lib/utils";

/** Pre-generated organic "puff" outlines (unit radius ≈ 1). */
function puffPath(seed: number) {
  const rnd = seeded(seed);
  const lobes = 6 + Math.floor(rnd() * 3);
  const start = rnd() * Math.PI * 2;
  const inner = (i: number) => {
    const a = start + (i / lobes) * Math.PI * 2;
    const r = 0.62 + rnd() * 0.12;
    return [Math.cos(a) * r, Math.sin(a) * r * 0.92];
  };
  const first = inner(0);
  let d = `M${first[0].toFixed(3)} ${first[1].toFixed(3)}`;
  for (let i = 0; i < lobes; i++) {
    const a = start + ((i + 0.5) / lobes) * Math.PI * 2;
    const r = 1.12 + rnd() * 0.32;
    const c = [Math.cos(a) * r, Math.sin(a) * r * 0.92];
    const next = i === lobes - 1 ? first : inner(i + 1);
    d += ` Q${c[0].toFixed(3)} ${c[1].toFixed(3)} ${next[0].toFixed(3)} ${next[1].toFixed(3)}`;
  }
  return d + "Z";
}

export const PUFFS = Array.from({ length: 8 }, (_, i) => puffPath(1000 + i * 7919));

export function KernelDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={`${id}-shade`} cx="35%" cy="28%" r="80%">
        <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
        <stop offset="0.38" stopColor="#fff" stopOpacity="0.05" />
        <stop offset="0.75" stopColor="#000" stopOpacity="0.08" />
        <stop offset="1" stopColor="#3b1d05" stopOpacity="0.38" />
      </radialGradient>
    </defs>
  );
}

interface KernelProps {
  defsId: string;
  visual: FlavorVisual;
  seed: number;
  size?: number;
}

/** One illustrated popcorn kernel centered at 0,0 (wrap in a translated <g>). */
export function KernelShape({ defsId, visual, seed, size = 10 }: KernelProps) {
  const rnd = seeded(seed);
  const path = PUFFS[Math.floor(rnd() * PUFFS.length)];
  const color = visual.kernels[Math.floor(rnd() * visual.kernels.length)];
  const rot = Math.floor(rnd() * 360);
  const sw = 1 / size;
  return (
    <g transform={`rotate(${rot}) scale(${size})`}>
      <path d={path} fill={color} />
      {visual.texture === "drizzle" && (
        <path
          d={`M-0.9 ${(-0.2 + rnd() * 0.4).toFixed(2)} q0.45 -0.5 0.9 0 t0.9 0`}
          fill="none"
          stroke={visual.accent}
          strokeWidth={0.22}
          strokeLinecap="round"
          opacity={0.75}
        />
      )}
      {visual.texture === "swirl" && (
        <path
          d={`M-0.7 0.5 C-0.3 -0.6 0.3 0.6 0.8 -0.4`}
          fill="none"
          stroke={visual.accent}
          strokeWidth={0.2}
          strokeLinecap="round"
          opacity={0.6}
        />
      )}
      {(visual.texture === "speckle" || visual.texture === "dust") &&
        Array.from({ length: visual.texture === "speckle" ? 4 : 6 }).map((_, i) => (
          <circle
            key={i}
            cx={(rnd() - 0.5) * 1.3}
            cy={(rnd() - 0.5) * 1.2}
            r={visual.texture === "speckle" ? 0.1 + rnd() * 0.06 : 0.06 + rnd() * 0.05}
            fill={visual.accent}
            opacity={visual.texture === "speckle" ? 0.85 : 0.55}
          />
        ))}
      <path d={path} fill={`url(#${defsId}-shade)`} stroke="#7a4a12" strokeOpacity={0.18} strokeWidth={sw} />
    </g>
  );
}
