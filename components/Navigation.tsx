"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useBag } from "./BagProvider";
import { navLinks } from "@/lib/site";
import { business, links } from "@/data/business";
import { InstagramIcon } from "./icons";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center", className)}>
      <Image
        src="/images/logo/kettle-king-badge-256.png"
        alt="Kettle King — gourmet flavored hand popped kettle corn, Reno, NV"
        width={256}
        height={256}
        className="h-14 w-14 rounded-full shadow-md sm:h-16 sm:w-16"
        priority
        draggable={false}
      />
    </span>
  );
}

/** The whole logo (plus a little space around it) returns to the top of the home page. */
export function LogoLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      draggable={false}
      aria-label="Kettle King of Nevada — back to top"
      className={cn("relative z-10 -ml-3 flex shrink-0 cursor-pointer items-center px-3 select-none", className)}
    >
      <Logo />
    </Link>
  );
}

export function BagButton({ className }: { className?: string }) {
  const { count, openBag, bump, hydrated } = useBag();
  const reduce = useReducedMotion();
  return (
    <motion.button
      key={reduce ? "static" : bump}
      initial={bump && !reduce ? { scale: 1 } : false}
      animate={bump && !reduce ? { scale: [1, 1.25, 0.92, 1.08, 1], rotate: [0, -8, 6, 0] } : undefined}
      transition={{ duration: 0.6 }}
      onClick={openBag}
      className={cn("relative grid h-11 w-11 place-items-center rounded-full bg-ink text-cream shadow-lg transition hover:bg-burgundy", className)}
      aria-label={`Open my bag, ${count} item${count === 1 ? "" : "s"}`}
    >
      <ShoppingBag className="h-5 w-5" />
      {hydrated && count > 0 && (
        <span className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-black text-ink ring-2 ring-popcorn">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </motion.button>
  );
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="hidden bg-burgundy text-[12px] text-cream/90 md:block">
        <div className="container-kk flex h-8 items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="text-gold">♛</span> Hand-popped in {business.location} · Serving Reno, Sparks, Carson City & beyond
          </span>
          <span className="flex items-center gap-5">
            <a href={links.tel} className="flex items-center gap-1.5 hover:text-champagne">
              <Phone className="h-3.5 w-3.5" /> {business.phoneDisplay}
            </a>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-champagne">
              <InstagramIcon className="h-3.5 w-3.5" /> {business.instagramHandle}
            </a>
          </span>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled ? "border-b border-gold/40 bg-popcorn/90 shadow-[0_8px_30px_-18px_rgba(59,29,5,0.45)] backdrop-blur-xl" : "bg-popcorn/70 backdrop-blur-md",
        )}
      >
        <nav className="container-kk flex h-[72px] items-center justify-between gap-4" aria-label="Main">
          <LogoLink className="h-full" />

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-full px-3 py-2 text-[13.5px] font-semibold text-ink/80 transition hover:bg-gold/15 hover:text-royal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <Link href="/#flavors" data-pop className="btn-royal hidden !px-5 !py-3 text-[13px] md:inline-flex">
              ORDER POPCORN
            </Link>
            <BagButton />
            <button
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink/80 text-ink xl:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-burgundy text-cream"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="awning h-10 w-full shrink-0" aria-hidden="true" />
            <div className="container-kk flex items-center justify-between py-4">
              <LogoLink onClick={() => setOpen(false)} />
              <button className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream/60" onClick={() => setOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="container-kk mt-4 flex flex-col">
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-cream/15 py-4 font-display text-3xl font-black tracking-tight hover:text-champagne"
                  >
                    {l.label}
                    <span className="text-gold">♛</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-kk mt-8 mb-28 flex flex-col gap-3">
              <Link href="/#flavors" onClick={() => setOpen(false)} className="btn-gold">
                ORDER POPCORN
              </Link>
              <a href={links.tel} className="btn-ghost-light">
                <Phone className="h-4 w-4" /> Call {business.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
