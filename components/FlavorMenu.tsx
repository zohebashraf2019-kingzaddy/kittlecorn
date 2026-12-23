"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FLAVORS_PREVIEW_COUNT, bagPricing, filterLabels, menuFlavors, type FlavorFilter } from "@/data/flavors";
import { FlavorCard } from "./FlavorCard";
import { SectionHeading } from "./ui";
import { cn, money } from "@/lib/utils";

export function FlavorMenu() {
  const [filter, setFilter] = useState<"all" | FlavorFilter>("all");
  const [expanded, setExpanded] = useState(false);
  const matches = filter === "all" ? menuFlavors : menuFlavors.filter((f) => f.filters.includes(filter));
  const shown = expanded ? matches : matches.slice(0, FLAVORS_PREVIEW_COUNT);

  const toggle = () => {
    if (expanded) document.getElementById("flavors")?.scrollIntoView({ block: "start" });
    setExpanded((e) => !e);
  };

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

        <div className="mx-auto mt-8 flex max-w-2xl flex-col overflow-hidden rounded-[28px] border-2 border-gold bg-white text-center shadow-soft sm:flex-row">
          <p className="flex-1 px-6 py-4">
            <span className="block font-display text-3xl font-black text-royal">{money(bagPricing.price)}</span>
            <span className="text-sm font-semibold text-ink/75">Every {bagPricing.size}</span>
          </p>
          <p className="flex-1 bg-royal px-6 py-4 text-cream">
            <span className="block font-display text-3xl font-black">
              {bagPricing.eventDeal.qty} for {money(bagPricing.eventDeal.price)}
            </span>
            <span className="text-sm font-semibold">When you buy at an event</span>
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="tablist" aria-label="Filter flavors">
          {filterLabels.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => {
                setFilter(f.id);
                setExpanded(false);
              }}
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

        {matches.length > FLAVORS_PREVIEW_COUNT && (
          <div className="mt-10 text-center">
            <button onClick={toggle} aria-expanded={expanded} className="btn-gold !px-8 !py-4 text-[15px]">
              {expanded ? (
                <>
                  Show fewer flavors <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Click here to view {matches.length - FLAVORS_PREVIEW_COUNT} more <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
