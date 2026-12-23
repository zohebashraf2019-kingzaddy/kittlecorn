"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs as baseFaqs, onlineFaqAnswers } from "@/data/faq";
import { SectionHeading } from "./ui";
import { cn } from "@/lib/utils";

export function FAQ({ online = false }: { online?: boolean }) {
  const faqs = online ? baseFaqs.map((f) => ({ ...f, a: onlineFaqAnswers[f.q] ?? f.a })) : baseFaqs;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream py-20 sm:py-28">
      <div className="container-kk max-w-4xl">
        <SectionHeading eyebrow="FAQ" title={<>Questions, <span className="text-royal">answered.</span></>} />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={cn("overflow-hidden rounded-3xl border bg-popcorn transition", isOpen ? "border-gold shadow-soft" : "border-gold/30")}>
                <h3>
                  <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
                    <span className="font-display text-lg font-black sm:text-xl">{f.q}</span>
                    <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-full transition", isOpen ? "rotate-45 bg-royal text-cream" : "bg-cream text-ink")}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p className="px-6 pb-6 leading-relaxed text-ink/75">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </div>
    </section>
  );
}
