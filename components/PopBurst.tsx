"use client";

import { useEffect } from "react";

const COLORS = ["#FFF1C9", "#F9E2A0", "#EFB72C", "#FFD875", "#FFFCF5"];

/**
 * Tiny popcorn "pop" on any element marked with `data-pop`.
 * Pure DOM + Web Animations API — no re-renders, honors reduced motion.
 */
export function PopBurst() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onClick = (e: MouseEvent) => {
      if (reduce.matches) return;
      const target = (e.target as HTMLElement | null)?.closest("[data-pop]");
      if (!target) return;
      const x = e.clientX || target.getBoundingClientRect().left + target.clientWidth / 2;
      const y = e.clientY || target.getBoundingClientRect().top + target.clientHeight / 2;
      for (let i = 0; i < 10; i++) {
        const el = document.createElement("span");
        const size = 8 + Math.random() * 9;
        el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size * 0.85}px;border-radius:45% 55% 50% 50%;background:radial-gradient(circle at 35% 30%,#fff,${COLORS[i % COLORS.length]} 55%,#d9a441);pointer-events:none;z-index:9999;box-shadow:${size * 0.3}px 0 0 -1px ${COLORS[(i + 2) % COLORS.length]},-${size * 0.25}px ${size * 0.2}px 0 -1px ${COLORS[(i + 1) % COLORS.length]}`;
        document.body.appendChild(el);
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
        const dist = 40 + Math.random() * 70;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        el.animate(
          [
            { transform: "translate(-50%,-50%) scale(0.2) rotate(0deg)", opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate(calc(-50% + ${dx * 1.2}px), calc(-50% + ${dy + 60}px)) scale(0.8) rotate(${Math.random() * 540}deg)`, opacity: 0 },
          ],
          { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" },
        ).onfinish = () => el.remove();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
