"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, Plus, ShoppingBag, Wand, X } from "lucide-react";
import type { Flavor } from "@/data/flavors";
import { getFlavor } from "@/data/flavors";
import { recommendationCombos } from "@/data/settings";
import { useBag } from "./BagProvider";
import { FlavorBag, KernelSample, SingleKernel } from "./popcorn/FlavorBag";
import { HeatMeter, Modal, QtyStepper } from "./ui";
import { money } from "@/lib/utils";

function pairsWith(id: string) {
  const set = new Set<string>();
  recommendationCombos.forEach((c) => {
    if (c.parts.some((p) => p.flavorId === id)) c.parts.forEach((p) => p.flavorId !== id && set.add(p.flavorId));
  });
  return [...set].slice(0, 3).map((x) => getFlavor(x)?.name).filter(Boolean) as string[];
}

function PriceLine({ flavor }: { flavor: Flavor }) {
  return flavor.price != null ? (
    <span className="font-bold">{money(flavor.price)}</span>
  ) : (
    <span className="text-xs font-semibold text-caramel">Price confirmed upon request</span>
  );
}

export function FlavorCard({ flavor, index = 0 }: { flavor: Flavor; index?: number }) {
  const { addItem, toast, sendToBuilder } = useBag();
  const [qty, setQty] = useState(1);
  const [details, setDetails] = useState(false);
  const reduce = useReducedMotion();
  const pairs = pairsWith(flavor.id);

  const add = () => {
    addItem({ kind: "flavor", flavorId: flavor.id, qty });
    toast(`${qty} × ${flavor.name} added`);
    setQty(1);
  };

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.04 }}
      className="group card relative flex flex-col overflow-hidden"
    >
      <div
        className="relative flex h-64 items-end justify-center overflow-hidden"
        style={{ background: `radial-gradient(circle at 50% 75%, ${flavor.visual.swatch}33, transparent 62%), linear-gradient(180deg, #FFF5DF, #FFFCF5)` }}
      >
        <div className="stripes-gold absolute inset-0 opacity-60" aria-hidden="true" />
        {/* popping kernels on hover */}
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            aria-hidden="true"
            className="absolute bottom-40 opacity-0 transition-all duration-500 group-hover:opacity-100 motion-reduce:hidden"
            style={{ left: `${30 + i * 13}%`, transitionDelay: `${i * 70}ms` }}
          >
            <span className="block translate-y-8 transition-transform duration-500 group-hover:-translate-y-6" style={{ transitionDelay: `${i * 70}ms` }}>
              <SingleKernel flavorId={flavor.id} seed={i * 31 + flavor.id.length} size={22 + (i % 2) * 6} />
            </span>
          </span>
        ))}
        {flavor.photo ? (
          <Image
            src={flavor.photo}
            alt={`${flavor.name} kettle corn`}
            fill
            sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="relative w-40 transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:-rotate-2">
            <FlavorBag flavorId={flavor.id} className="h-auto w-full" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border-transparent" style={{ background: `${flavor.visual.swatch}22`, color: "#171310" }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: flavor.visual.swatch }} />
            {flavor.category}
          </span>
          <HeatMeter heat={flavor.heat} />
        </div>
        <h3 className="mt-3 font-display text-2xl leading-tight font-black">{flavor.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{flavor.description}</p>

        {pairs.length > 0 && (
          <p className="mt-2 text-xs text-ink/60 transition-all duration-300 lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-12 lg:group-hover:opacity-100">
            <span className="font-semibold text-caramel">Mixes well with:</span> {pairs.join(", ")}
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2">
            <QtyStepper value={qty} onChange={setQty} label={`${flavor.name} quantity`} />
            <PriceLine flavor={flavor} />
          </div>
          <button onClick={add} data-pop className="btn-royal mt-3 w-full !py-3">
            <ShoppingBag className="h-4 w-4" /> Add to Bag
          </button>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                sendToBuilder([{ flavorId: flavor.id, pct: 0 }], undefined, "append");
                toast(`${flavor.name} added to your custom mix`);
              }}
              className="btn !px-3 !py-2.5 border border-gold/60 bg-cream text-[12.5px] text-ink hover:bg-champagne"
            >
              <Wand className="h-3.5 w-3.5" /> Add to Mix
            </button>
            <button onClick={() => setDetails(true)} className="btn !px-3 !py-2.5 border border-ink/15 text-[12.5px] text-ink hover:bg-ink hover:text-cream">
              <Eye className="h-3.5 w-3.5" /> Details
            </button>
          </div>
        </div>
      </div>

      <FlavorDetails flavor={flavor} open={details} onClose={() => setDetails(false)} />
    </motion.article>
  );
}

export function FlavorDetails({ flavor, open, onClose }: { flavor: Flavor; open: boolean; onClose: () => void }) {
  const { addItem, toast, sendToBuilder } = useBag();
  const [qty, setQty] = useState(1);
  const pairs = pairsWith(flavor.id);
  const concept = flavor.collection === "test-kitchen";
  return (
    <Modal open={open} onClose={onClose} label={`${flavor.name} details`}>
      <button onClick={onClose} className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white shadow" aria-label="Close details">
        <X className="h-5 w-5" />
      </button>
      <div className="grid md:grid-cols-2">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden p-8" style={{ background: `radial-gradient(circle at 50% 60%, ${flavor.visual.swatch}40, #FFF5DF 70%)` }}>
          {flavor.photo ? (
            <Image src={flavor.photo} alt={`${flavor.name} kettle corn`} fill sizes="(min-width:768px) 450px, 100vw" className="object-cover" />
          ) : concept ? <KernelSample flavorId={flavor.id} className="w-56" /> : <FlavorBag flavorId={flavor.id} className="w-56" />}
        </div>
        <div className="p-6 sm:p-8">
          {concept && <span className="chip border-gold bg-champagne/40 text-ink">Flavor Concept • Request Availability</span>}
          <p className="eyebrow mt-2">{flavor.category}</p>
          <h3 className="mt-2 font-display text-4xl font-black">{flavor.name}</h3>
          <p className="mt-3 text-ink/75">{flavor.description}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {flavor.colorName && (
              <div className="rounded-2xl bg-cream p-3">
                <dt className="text-xs font-bold text-caramel uppercase">Color</dt>
                <dd className="mt-0.5 flex items-center gap-2 font-semibold">
                  <span className="h-3 w-3 rounded-full" style={{ background: flavor.visual.swatch }} />
                  {flavor.colorName}
                </dd>
              </div>
            )}
            <div className="rounded-2xl bg-cream p-3">
              <dt className="text-xs font-bold text-caramel uppercase">Heat guide</dt>
              <dd className="mt-0.5 font-semibold">{["No heat", "Mild", "Medium", "Hot"][flavor.heat]}</dd>
            </div>
            {pairs.length > 0 && (
              <div className="col-span-2 rounded-2xl bg-cream p-3">
                <dt className="text-xs font-bold text-caramel uppercase">Mixes well with</dt>
                <dd className="mt-0.5 font-semibold">{pairs.join(" · ")}</dd>
              </div>
            )}
          </dl>
          <p className="mt-4 text-xs text-ink/60">Ingredient or allergen questions? Please contact Kettle King directly before ordering.</p>
          <div className="mt-5 flex items-center justify-between">
            <QtyStepper value={qty} onChange={setQty} />
            {flavor.price != null ? <span className="font-bold">{money(flavor.price)}</span> : <span className="text-xs font-semibold text-caramel">Price confirmed upon request</span>}
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              data-pop
              className="btn-royal flex-1"
              onClick={() => {
                addItem({ kind: "flavor", flavorId: flavor.id, qty });
                toast(concept ? `${flavor.name} request added` : `${qty} × ${flavor.name} added`);
                onClose();
              }}
            >
              <ShoppingBag className="h-4 w-4" /> {concept ? "Request This Flavor" : "Add to Bag"}
            </button>
            {!concept && (
              <button
                className="btn-outline flex-1"
                onClick={() => {
                  onClose();
                  sendToBuilder([{ flavorId: flavor.id, pct: 0 }], undefined, "append");
                }}
              >
                <Plus className="h-4 w-4" /> Add to Custom Mix
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
