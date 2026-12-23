"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, ShoppingBag, X } from "lucide-react";
import { bagPricing, popcornPhoto, type Flavor } from "@/data/flavors";
import { useBag } from "./BagProvider";
import { FlavorBag } from "./popcorn/FlavorBag";
import { HeatMeter, Modal, QtyStepper } from "./ui";
import { money } from "@/lib/utils";

function PriceLine({ flavor }: { flavor: Flavor }) {
  return flavor.price != null ? (
    <span className="text-right leading-tight">
      <span className="block font-display text-2xl font-black text-royal">{money(flavor.price)}</span>
      <span className="block text-xs font-semibold text-ink/60">{bagPricing.size}</span>
    </span>
  ) : (
    <span className="text-xs font-semibold text-caramel">Price confirmed upon request</span>
  );
}

export function FlavorCard({ flavor, index = 0 }: { flavor: Flavor; index?: number }) {
  const { addItem, toast } = useBag();
  const [qty, setQty] = useState(1);
  const [details, setDetails] = useState(false);
  const reduce = useReducedMotion();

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
        className="relative flex h-[300px] items-end justify-center overflow-hidden"
        style={{ background: `radial-gradient(circle at 50% 75%, ${flavor.swatch}33, transparent 62%), linear-gradient(180deg, #FFF5DF, #FFFCF5)` }}
      >
        <div className="stripes-gold absolute inset-0 opacity-60" aria-hidden="true" />
        <FlavorBag
          flavorId={flavor.id}
          sizes="200px"
          className="relative mb-3 h-[272px] w-auto drop-shadow-[0_14px_14px_rgba(59,29,5,0.32)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:-rotate-2 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip border-transparent" style={{ background: `${flavor.swatch}22`, color: "#171310" }}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: flavor.swatch }} />
            {flavor.category}
          </span>
          <HeatMeter heat={flavor.heat} />
        </div>
        <h3 className="mt-3 font-display text-2xl leading-tight font-black">{flavor.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{flavor.description}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2">
            <QtyStepper value={qty} onChange={setQty} label={`${flavor.name} quantity`} />
            <PriceLine flavor={flavor} />
          </div>
          <button onClick={add} data-pop className="btn-royal mt-3 w-full !py-3">
            <ShoppingBag className="h-4 w-4" /> Add to Bag
          </button>
          <button onClick={() => setDetails(true)} className="btn mt-2 w-full !py-2.5 border border-ink/15 text-[12.5px] text-ink hover:bg-ink hover:text-cream">
            <Eye className="h-3.5 w-3.5" /> Details
          </button>
        </div>
      </div>

      <FlavorDetails flavor={flavor} open={details} onClose={() => setDetails(false)} />
    </motion.article>
  );
}

export function FlavorDetails({ flavor, open, onClose }: { flavor: Flavor; open: boolean; onClose: () => void }) {
  const { addItem, toast } = useBag();
  const [qty, setQty] = useState(1);
  return (
    <Modal open={open} onClose={onClose} label={`${flavor.name} details`}>
      <button onClick={onClose} className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white shadow" aria-label="Close details">
        <X className="h-5 w-5" />
      </button>
      <div className="grid md:grid-cols-2">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden p-8" style={{ background: `radial-gradient(circle at 50% 60%, ${flavor.swatch}40, #FFF5DF 70%)` }}>
          <Image src={popcornPhoto(flavor.id)} alt={`Close-up of ${flavor.name} popcorn`} fill sizes="(min-width:768px) 400px, 100vw" className="object-cover" />
        </div>
        <div className="p-6 sm:p-8">
          <p className="eyebrow mt-2">{flavor.category}</p>
          <h3 className="mt-2 font-display text-4xl font-black">{flavor.name}</h3>
          <p className="mt-3 text-ink/75">{flavor.description}</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {flavor.colorName && (
              <div className="rounded-2xl bg-cream p-3">
                <dt className="text-xs font-bold text-caramel uppercase">Color</dt>
                <dd className="mt-0.5 flex items-center gap-2 font-semibold">
                  <span className="h-3 w-3 rounded-full" style={{ background: flavor.swatch }} />
                  {flavor.colorName}
                </dd>
              </div>
            )}
            <div className="rounded-2xl bg-cream p-3">
              <dt className="text-xs font-bold text-caramel uppercase">Heat guide</dt>
              <dd className="mt-0.5 font-semibold">{["No heat", "Mild", "Medium", "Hot"][flavor.heat]}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-ink/60">Ingredient or allergen questions? Please contact Kettle King directly before ordering.</p>
          <div className="mt-5 flex items-center justify-between">
            <QtyStepper value={qty} onChange={setQty} />
            <PriceLine flavor={flavor} />
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              data-pop
              className="btn-royal flex-1"
              onClick={() => {
                addItem({ kind: "flavor", flavorId: flavor.id, qty });
                toast(`${qty} × ${flavor.name} added`);
                onClose();
              }}
            >
              <ShoppingBag className="h-4 w-4" /> Add to Bag
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
