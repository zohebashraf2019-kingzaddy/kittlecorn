"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { FlaskConical, ShoppingBag } from "lucide-react";
import { filterLabels, menuFlavors, testKitchenFlavors, type Flavor, type FlavorFilter } from "@/data/flavors";
import { FlavorCard, FlavorDetails } from "./FlavorCard";
import { KernelSample } from "./popcorn/FlavorBag";
import { HeatMeter, Reveal, SectionHeading } from "./ui";
import { useBag } from "./BagProvider";
import { cn } from "@/lib/utils";

export function FlavorMenu() {
  const [filter, setFilter] = useState<"all" | FlavorFilter>("all");
  const shown = filter === "all" ? menuFlavors : menuFlavors.filter((f) => f.filters.includes(filter));
  const conceptMatches = filter === "all" ? [] : testKitchenFlavors.filter((f) => f.filters.includes(filter));

  return (
    <section id="flavors" className="relative bg-popcorn py-20 sm:py-28">
      <div className="container-kk">
        <SectionHeading
          eyebrow="Our Flavors"
          title={
            <>
              Meet the <span className="text-royal">Royal Lineup</span>
            </>
          }
          sub={
            <>
              Sweet, savory, spicy, or somewhere in between.
              <br className="hidden sm:block" /> There&apos;s a crown for every craving.
            </>
          }
        />

        <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist" aria-label="Filter flavors">
          {filterLabels.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "shrink-0 rounded-full border-2 px-5 py-2.5 text-sm font-bold transition",
                filter === f.id ? "border-royal bg-royal text-cream shadow-royal" : "border-ink/10 bg-white text-ink/75 hover:border-gold",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {shown.map((f, i) => (
              <FlavorCard key={f.id} flavor={f} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {shown.length === 0 && (
          <div className="mx-auto mt-6 max-w-lg rounded-3xl border-2 border-dashed border-gold/60 bg-cream p-8 text-center">
            <p className="font-display text-2xl font-black">No {filterLabels.find((x) => x.id === filter)?.label.toLowerCase()} flavors on the official menu right now.</p>
            <p className="mt-2 text-sm text-ink/70">
              {conceptMatches.length ? "Check out the matching concepts in The King's Test Kitchen below — and ask about availability." : "Ask Kettle King about seasonal specials."}
            </p>
          </div>
        )}

        <TestKitchen highlight={conceptMatches.map((c) => c.id)} />
      </div>
    </section>
  );
}

function ConceptTile({ flavor, highlighted }: { flavor: Flavor; highlighted: boolean }) {
  const [open, setOpen] = useState(false);
  const { addItem, toast } = useBag();
  return (
    <div className={cn("group flex flex-col rounded-3xl border bg-white/80 p-4 transition hover:-translate-y-1 hover:shadow-soft", highlighted ? "border-royal ring-4 ring-royal/15" : "border-gold/30")}>
      <button onClick={() => setOpen(true)} className="relative mx-auto block aspect-square w-28 rounded-full transition group-hover:scale-105" style={{ background: `radial-gradient(circle, ${flavor.visual.swatch}30, transparent 70%)` }} aria-label={`View ${flavor.name} concept`}>
        <KernelSample flavorId={flavor.id} className="h-full w-full" />
      </button>
      <p className="mt-3 text-center font-display text-lg leading-tight font-black">{flavor.name}</p>
      <p className="mt-1 text-center text-xs text-ink/60">{flavor.description}</p>
      <div className="mt-2 flex justify-center">
        <HeatMeter heat={flavor.heat} />
      </div>
      <button
        onClick={() => {
          addItem({ kind: "flavor", flavorId: flavor.id, qty: 1 });
          toast(`${flavor.name} request added`);
        }}
        className="mt-auto pt-3"
      >
        <span className="btn w-full !py-2 border border-ink/15 text-xs text-ink group-hover:border-gold hover:bg-ink hover:text-cream">
          <ShoppingBag className="h-3.5 w-3.5" /> Request Availability
        </span>
      </button>
      <FlavorDetails flavor={flavor} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

function TestKitchen({ highlight }: { highlight: string[] }) {
  return (
    <div id="test-kitchen" className="relative mt-24 overflow-hidden rounded-[36px] border border-gold/40 bg-cream p-6 sm:p-10">
      <div className="stripes-gold absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative">
        <Reveal className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <FlaskConical className="h-4 w-4" /> Experimental Flavors
            </p>
            <h3 className="mt-2 font-display text-4xl font-black sm:text-5xl">The King&apos;s Test Kitchen</h3>
            <p className="mt-3 text-ink/70">
              Dreamed-up flavor concepts we&apos;d love your feedback on. These are not part of the current menu — tap “Request Availability” and Kettle King will let you know what&apos;s possible.
            </p>
          </div>
          <span className="chip shrink-0 border-gold bg-champagne/60 px-4 py-2 text-sm text-ink">Flavor Concept • Request Availability</span>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {testKitchenFlavors.map((f) => (
            <ConceptTile key={f.id} flavor={f} highlighted={highlight.includes(f.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
