"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Reliable in-page navigation for every "#section" / "/#section" link on the site.
 * - Clicking a tab always scrolls to its section (even if the URL hash is already set).
 * - Clicking the logo ("/" or "/#home") always returns to the very top.
 * - Arriving from another page with a hash (e.g. /fundraisers → /#gallery) lands on that section.
 */
const TOP_IDS = new Set(["", "home", "top"]);

function scrollToId(id: string, smooth = true) {
  const behavior: ScrollBehavior =
    smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
  if (TOP_IDS.has(id)) {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  const header = document.querySelector("header");
  const offset = (header?.getBoundingClientRect().height ?? 72) + 8;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

export function HashScroll() {
  const pathname = usePathname();
  /** Set when a link without a section hash leads to another page, so it opens at the very top. */
  const openAtTop = useRef(false);

  // Intercept clicks before Next.js handles them (capture phase).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const raw = a.getAttribute("href");
      if (!raw) return;
      const url = new URL(raw, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) {
        openAtTop.current = TOP_IDS.has(url.hash.replace(/^#/, ""));
        return;
      }
      // same page: "#x", "/#x", or "/" (logo)
      if (url.search !== window.location.search && url.search !== "") return;
      const id = decodeURIComponent(url.hash.replace(/^#/, ""));
      e.preventDefault();
      const run = () => {
        if (scrollToId(id)) {
          const newUrl = TOP_IDS.has(id) ? url.pathname : `${url.pathname}#${id}`;
          window.history.replaceState(window.history.state, "", newUrl);
        }
      };
      // If a menu/drawer locked scrolling, let it close first.
      if (document.body.style.overflow === "hidden") setTimeout(run, 80);
      else run();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Arriving on a page with a hash (cross-page navigation or direct link).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (!id || TOP_IDS.has(id)) {
      if (!openAtTop.current) return;
      openAtTop.current = false;
      // After Next.js has done its own scroll, which stops just below the top bar.
      const t = setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 60);
      return () => clearTimeout(t);
    }
    let tries = 0;
    const tick = () => {
      if (scrollToId(id, false) || tries++ > 20) return;
      setTimeout(tick, 100);
    };
    const t = setTimeout(tick, 60);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
