"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { MapPin, Play, Sparkles, Wand } from "lucide-react";
import { SingleKernel } from "./popcorn/FlavorBag";
import { CrownIcon } from "./icons";

const floaters = [
  { f: "classic-kettle", x: "2%", y: "30%", s: 46, d: 0 },
  { f: "caramel", x: "47%", y: "12%", s: 40, d: 1.2 },
  { f: "chile-lime", x: "50%", y: "80%", s: 44, d: 2.1 },
  { f: "fruity", x: "91%", y: "12%", s: 38, d: 0.6 },
  { f: "cheddar", x: "93%", y: "70%", s: 48, d: 1.7 },
  { f: "strawberry-cheesecake", x: "40%", y: "90%", s: 34, d: 2.6 },
  { f: "classic-kettle", x: "66%", y: "5%", s: 32, d: 3.1 },
  { f: "caramel", x: "2%", y: "86%", s: 36, d: 0.9 },
];

const sparkles = [
  ["58%", "22%", 0], ["80%", "30%", 1.1], ["66%", "56%", 2], ["88%", "44%", 0.5], ["74%", "16%", 1.6], ["48%", "40%", 2.4],
] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const imgX = useTransform(sx, (v) => v * -14);
  const imgY = useTransform(sy, (v) => v * -10);
  const floatX = useTransform(sx, (v) => v * 28);
  const floatY = useTransform(sy, (v) => v * 22);

  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    if (!mq.matches) return;
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
  });

  return (
    <section id="home" className="relative isolate overflow-clip bg-parchment">
      {/* Desktop full-bleed product composition */}
      <motion.div className="absolute inset-0 -z-20 hidden lg:block" style={{ x: imgX, y: imgY, scale: 1.06 }}>
        <motion.div
          className="h-full w-full"
          initial={reduce ? false : { scale: 1.06 }}
          animate={reduce ? undefined : { scale: [1.06, 1, 1.03] }}
          transition={{ duration: 16, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        >
          <Image
            src="/images/products/hero-royal-lineup.webp"
            alt="Caramel, Classic Kettle, Chile Lime and Fruity Kettle King bags beneath a floating golden crown"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_60%]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,#F3E6CC_0%,#F3E6CCf2_30%,#F3E6CCb3_44%,transparent_62%)] lg:block" />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-gradient-to-t from-parchment to-transparent lg:block" />

      {/* floating kernels */}
      <motion.div className="pointer-events-none absolute inset-0 -z-[5]" style={{ x: floatX, y: floatY }} aria-hidden="true">
        {floaters.map((k, i) => (
          <div key={i} className="absolute animate-float" style={{ left: k.x, top: k.y, animationDelay: `${k.d}s`, animationDuration: `${6 + (i % 3) * 1.6}s` }}>
            <SingleKernel flavorId={k.f} seed={i * 97 + 3} size={k.s} className="drop-shadow-[0_8px_10px_rgba(59,29,5,0.25)]" />
          </div>
        ))}
        {sparkles.map(([x, y, d], i) => (
          <span key={i} className="absolute hidden animate-sparkle text-champagne lg:block" style={{ left: x, top: y, animationDelay: `${d}s` }}>
            <Sparkles className="h-5 w-5 drop-shadow-[0_0_6px_#FFD875]" />
          </span>
        ))}
      </motion.div>

      <div className="container-kk grid min-h-[calc(100svh-104px)] items-center gap-6 pt-10 pb-6 lg:min-h-[700px] lg:grid-cols-[1.25fr_0.75fr] lg:py-16">
        <div className="relative z-10 max-w-2xl">
          <motion.div {...fade(0.05)} className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-popcorn/80 py-1.5 pr-4 pl-2 shadow-sm backdrop-blur">
            <CrownIcon className="h-5 w-7" />
            <span className="text-[12px] font-bold tracking-wide text-burgundy">Locally Hand-Popped in Nevada</span>
          </motion.div>

          <motion.h1 {...fade(0.15)} className="mt-6 font-display text-[42px] leading-[0.92] font-black tracking-tight text-ink sm:text-6xl lg:text-[64px] xl:text-[76px]">
            BOW DOWN TO
            <span className="mt-1 block text-royal">
              THE KING
              <br className="hidden sm:block" /> OF POPCORN.
            </span>
          </motion.h1>

          <motion.p {...fade(0.28)} className="script mt-4 text-2xl text-caramel sm:text-[28px]">
            Gourmet Flavors. Hand-Popped Perfection.
          </motion.p>

          <motion.p {...fade(0.36)} className="mt-4 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg">
            Hand-popped in Sparks, Nevada. From sweet and salty classics to bold and unexpected flavors, discover your next favorite snack.
          </motion.p>

          <motion.div {...fade(0.46)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="#build" data-pop className="btn-royal !py-4 text-[15px]">
              <Wand className="h-4 w-4" /> Build Your Royal Mix
            </Link>
            <Link href="#flavors" data-pop className="btn-gold !py-4 text-[15px]">
              Explore Our Flavors
            </Link>
            <Link href="#events" data-pop className="btn-outline !py-4 text-[15px]">
              <MapPin className="h-4 w-4" /> Find Us Near You
            </Link>
          </motion.div>

          <motion.a {...fade(0.56)} href="#watch" className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-ink/75 hover:text-royal">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-champagne shadow-lg transition group-hover:scale-110 group-hover:bg-royal">
              <Play className="h-4 w-4 fill-current" />
            </span>
            Watch the Kettle King commercial
          </motion.a>
        </div>

        {/* Mobile / tablet product image */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative -mx-5 aspect-[4/3] overflow-hidden sm:-mx-8 sm:aspect-[16/10] lg:hidden"
        >
          <Image
            src="/images/products/hero-royal-lineup.webp"
            alt="Kettle King bags of Caramel, Classic Kettle, Chile Lime and Fruity under a golden crown"
            fill
            priority
            sizes="100vw"
            className="scale-[1.35] object-cover object-[68%_62%]"
          />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-parchment to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}

const marqueeItems = ["HAND-POPPED IN NEVADA", "FAMILY OWNED", "GOURMET FLAVORS", "CUSTOM ORDERS", "FUNDRAISERS", "LOCAL EVENTS", "GIFT BOXES"];

export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {marqueeItems.map((m) => (
        <span key={m} className="flex items-center font-display text-lg font-black tracking-wide whitespace-nowrap text-cream sm:text-xl">
          <span className="px-6">{m}</span>
          <span className="text-gold" aria-hidden="true">
            ♛
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y-4 border-gold bg-royal py-4" aria-label={marqueeItems.join(" • ")}>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
