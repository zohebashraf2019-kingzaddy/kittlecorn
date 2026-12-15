import type { ReactNode } from "react";
import { seeded } from "@/lib/utils";

/** Window of the clear pouch (viewBox 0 0 200 280). */
export const WINDOW = { x: 30, y: 72, w: 140, h: 188 };

export interface Slot {
  x: number;
  y: number;
  s: number;
  seed: number;
}

/** Deterministic popcorn slots filling the bag window from the bottom up. */
export function bagSlots(seed = 7, cols = 7, rows = 11): Slot[] {
  const rnd = seeded(seed);
  const slots: Slot[] = [];
  const dx = WINDOW.w / (cols - 0.5);
  const dy = WINDOW.h / (rows - 0.4);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const off = r % 2 ? dx / 2 : 0;
      slots.push({
        x: WINDOW.x + 6 + c * dx + off + (rnd() - 0.5) * 7,
        y: WINDOW.y + WINDOW.h - 8 - r * dy + (rnd() - 0.5) * 6,
        s: 10 + rnd() * 3.2,
        seed: Math.floor(rnd() * 1e6),
      });
    }
  }
  return slots.sort((a, b) => b.y - a.y);
}

function splitName(name: string, max = 11) {
  const words = name.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

interface BagArtProps {
  id: string;
  kernels: ReactNode;
  defs?: ReactNode;
  sticker?: string;
  labelBg?: string;
  labelRing?: string;
  labelInk?: string;
  labelText?: string;
  darkMark?: boolean;
  className?: string;
  title?: string;
}

/** Premium gold-foil stand-up pouch with a clear window and the round Kettle King label. */
export function BagArt({
  id,
  kernels,
  defs,
  sticker,
  labelBg = "#C81016",
  labelRing = "#EFB72C",
  labelInk = "#FFF5DF",
  labelText,
  darkMark = true,
  className,
  title,
}: BagArtProps) {
  const stickerLines = sticker ? splitName(sticker, 10) : [];
  const nameLines = labelText ? splitName(labelText, 12) : [];
  const body = "M24 34 H176 Q181 34 181 40 L186 252 Q187 272 166 273 H34 Q13 272 14 252 L19 40 Q19 34 24 34 Z";
  return (
    <svg viewBox="0 0 200 290" className={className} role="img" aria-label={title ?? `${sticker ?? "Kettle King"} kettle corn bag`}>
      <defs>
        <linearGradient id={`${id}-foil`} x1="0" x2="1" y1="0" y2="0.2">
          <stop offset="0" stopColor="#B8862A" />
          <stop offset="0.18" stopColor="#F7D77A" />
          <stop offset="0.36" stopColor="#D6A43A" />
          <stop offset="0.58" stopColor="#FFE9A3" />
          <stop offset="0.8" stopColor="#C9952F" />
          <stop offset="1" stopColor="#9C6E1E" />
        </linearGradient>
        <linearGradient id={`${id}-seal`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE7A0" />
          <stop offset="1" stopColor="#C08E2E" />
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.78" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-label`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#000" stopOpacity="0.12" />
        </radialGradient>
        <clipPath id={`${id}-win`}>
          <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} rx="12" />
        </clipPath>
        <filter id={`${id}-shadow`} x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#3b1d05" floodOpacity="0.28" />
        </filter>
        {defs}
      </defs>

      {/* ground shadow */}
      <ellipse cx="100" cy="280" rx="78" ry="7" fill="#3b1d05" opacity="0.18" />

      <g filter={`url(#${id}-shadow)`}>
        <path d={body} fill={`url(#${id}-foil)`} />
        {/* inner back panel visible through window */}
        <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} rx="12" fill="#F3E3B8" />
        <g clipPath={`url(#${id}-win)`}>{kernels}</g>
        {/* window edge + gloss */}
        <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} rx="12" fill={`url(#${id}-gloss)`} />
        <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} rx="12" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" />
        {/* top seal & zipper */}
        <path d="M24 34 H176 Q181 34 181 40 L181.6 62 H18.4 L19 40 Q19 34 24 34Z" fill={`url(#${id}-seal)`} />
        <line x1="22" x2="178" y1="66" y2="66" stroke="#9C6E1E" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.7" />
        <circle cx="100" cy="47" r="5" fill="#7a5418" opacity="0.55" />
        <path d="M24 34 H176" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.5" />
        {/* side crimps */}
        <path d="M20 70 L23 250" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M180 70 L177 250" stroke="#000" strokeOpacity="0.12" strokeWidth="1" />
      </g>

      {/* round brand label */}
      <g>
        <circle cx="100" cy="178" r="47" fill={labelRing} />
        <circle cx="100" cy="178" r="43" fill={labelBg} />
        <circle cx="100" cy="178" r="43" fill={`url(#${id}-label)`} />
        <image
          href={darkMark ? "/images/logo/kettle-king-mark.png" : "/images/logo/kettle-king-mark-cream.png"}
          x="66"
          y={nameLines.length ? 146 : 154}
          width="68"
          height="44"
          preserveAspectRatio="xMidYMid meet"
        />
        {nameLines.length > 0 ? (
          <text x="100" y={nameLines.length > 2 ? 197 : 201} textAnchor="middle" fill={labelInk} fontFamily="var(--font-display), Georgia, serif" fontWeight={800} fontSize={nameLines.length > 2 ? 8 : 9.5}>
            {nameLines.map((l, i) => (
              <tspan key={i} x="100" dy={i === 0 ? 0 : nameLines.length > 2 ? 8.5 : 10.5}>
                {l}
              </tspan>
            ))}
          </text>
        ) : (
          <text x="100" y="204" textAnchor="middle" fill={labelInk} fontFamily="var(--font-body), sans-serif" fontSize="5.6" opacity="0.85">
            Gourmet hand-popped kettle corn
          </text>
        )}
      </g>

      {/* flavor sticker */}
      {stickerLines.length > 0 && (
        <g transform="translate(58 104) rotate(-8)">
          <circle r="25" fill="#FFFCF5" stroke="#171310" strokeOpacity="0.15" />
          <circle r="21.5" fill="none" stroke="#171310" strokeOpacity="0.35" strokeDasharray="1.5 1.8" />
          <text textAnchor="middle" fontFamily="var(--font-script), cursive" fill="#171310" fontSize={stickerLines.length > 1 ? 8.2 : 9.5} y={stickerLines.length > 1 ? -2 : 3}>
            {stickerLines.map((l, i) => (
              <tspan key={i} x="0" dy={i === 0 ? 0 : 9.5}>
                {l}
              </tspan>
            ))}
          </text>
        </g>
      )}
      {title && <title>{title}</title>}
    </svg>
  );
}
