"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FLAVORS_PREVIEW_COUNT, filterLabels, menuFlavors, type FlavorFilter } from "@/data/flavors";
import { FlavorCard } from "./FlavorCard";
import { SectionHeading } from "./ui";
import { cn } from "@/lib/utils";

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
