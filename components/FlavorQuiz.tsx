"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, RotateCcw, ShoppingBag, Sparkles, Wand } from "lucide-react";
import { getFlavor } from "@/data/flavors";
import { recommendationCombos, type Adventure, type Craving, type Occasion, type RecommendationCombo } from "@/data/settings";
import { useBag } from "./BagProvider";
import { FlavorBag } from "./popcorn/FlavorBag";
import { SectionHeading } from "./ui";
import { cn, flavorName, uid } from "@/lib/utils";

type Answers = { craving?: Craving; adventure?: Adventure; occasion?: Occasion; heat?: number };

const questions = [
  {
    key: "craving" as const,
    q: "What are you craving?",
    options: [
      { v: "sweet", label: "Something Sweet", icon: "🍯" },
      { v: "salty", label: "Something Salty", icon: "🧀" },
      { v: "spicy", label: "Something Spicy", icon: "🌶️" },
      { v: "fruity", label: "Something Fruity", icon: "🍓" },
      { v: "everything", label: "A Little of Everything", icon: "👑" },
    ],
  },
  {
    key: "adventure" as const,
    q: "How adventurous are you?",
    options: [
      { v: "classic", label: "Keep It Classic", icon: "🎩" },
      { v: "surprise", label: "Surprise Me", icon: "🎁" },
      { v: "heat", label: "Bring the Heat", icon: "🔥" },
      { v: "wild", label: "Give Me Something Wild", icon: "🎢" },
    ],
  },
  {
    key: "occasion" as const,
    q: "What's the occasion?",
    options: [
      { v: "movie", label: "Movie Night", icon: "🎬" },
      { v: "personal", label: "Personal Snack", icon: "🙋" },
      { v: "birthday", label: "Birthday Party", icon: "🎂" },
      { v: "gift", label: "Gift", icon: "🎀" },
      { v: "family", label: "Family Gathering", icon: "🏡" },
      { v: "school", label: "School Event", icon: "🏫" },
      { v: "corporate", label: "Corporate Event", icon: "💼" },
    ],
  },
  {
    key: "heat" as const,
    q: "How much heat can you handle?",
    options: [
      { v: 0, label: "No Heat", icon: "🧊" },
      { v: 1, label: "Mild", icon: "🌶️" },
      { v: 2, label: "Medium", icon: "🌶️🌶️" },
      { v: 3, label: "Hot", icon: "🌶️🌶️🌶️" },
    ],
  },
];

const cravingText: Record<Craving, string> = {
  sweet: "your sweet tooth",
  salty: "your salty cravings",
  spicy: "your love of heat",
  fruity: "your fruity side",
  everything: "your a-little-of-everything mood",
};
const occasionText: Record<Occasion, string> = {
  movie: "movie night",
  personal: "personal snacking",
  birthday: "a birthday party",
  gift: "gifting",
  family: "family gatherings",
  school: "school events",
  corporate: "corporate events",
};

const maxHeat = (c: RecommendationCombo) => Math.max(...c.parts.map((p) => getFlavor(p.flavorId)?.heat ?? 0));

/** Rule-based recommendations — works entirely offline, no AI API required. */
export function rankCombos(a: Required<Answers>) {
  return recommendationCombos
    .filter((c) => maxHeat(c) <= a.heat)
    .map((c) => {
      let score = 0;
      if (c.cravings.includes(a.craving)) score += 4;
      if (c.adventure.includes(a.adventure)) score += 3;
      if (c.occasions.includes(a.occasion)) score += 2;
      if (a.adventure === "heat" || a.craving === "spicy") score += maxHeat(c) * 1.5;
      if (a.adventure === "classic") score -= maxHeat(c);
      return { c, score: score + Math.random() * 0.5 };
    })
    .sort((x, y) => y.score - x.score)
    .map((x) => x.c);
}

export function FlavorQuiz() {
  const { addItem, toast, sendToBuilder } = useBag();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [offset, setOffset] = useState(0);
  const [seed, setSeed] = useState(0);
  const done = step >= questions.length;

  const ranked = useMemo(
    () => (done ? rankCombos(answers as Required<Answers>) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [done, answers, seed],
  );
  const picks = ranked.length ? [0, 1, 2].map((i) => ranked[(offset + i) % ranked.length]).filter((c, i, arr) => arr.indexOf(c) === i) : [];

  const answer = (key: keyof Answers, v: string | number) => {
    setAnswers((p) => ({ ...p, [key]: v }));
    setStep((s) => s + 1);
    setOffset(0);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setOffset(0);
  };

  const q = questions[step];

  return (
    <section id="quiz" className="relative overflow-clip bg-ink py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,16,22,0.35),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(239,183,44,0.18),transparent_50%)]" aria-hidden="true" />
      <div className="container-kk relative">
        <SectionHeading
          light
          eyebrow="Smart Flavor Match"
          title={
            <>
              Find Your <span className="gold-text">Perfect Pop</span>
            </>
          }
          sub="Answer four quick questions and the King will recommend three royal combinations made for you."
        />

        <div className="mx-auto mt-12 max-w-5xl">
          {!done && (
            <div className="mx-auto max-w-3xl">
              <div className="mb-6 flex items-center gap-3">
                {questions.map((_, i) => (
                  <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream/15">
                    <motion.div className="h-full bg-gold" animate={{ width: i < step ? "100%" : i === step ? "35%" : "0%" }} />
                  </div>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                  <p className="text-sm font-bold text-champagne">
                    Question {step + 1} of {questions.length}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-black sm:text-4xl">{q.q}</h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {q.options.map((o) => (
                      <button
                        key={String(o.v)}
                        onClick={() => answer(q.key, o.v)}
                        data-pop
                        className={cn(
                          "group flex items-center gap-4 rounded-2xl border-2 border-cream/15 bg-cream/5 p-4 text-left transition hover:-translate-y-0.5 hover:border-gold hover:bg-cream/10",
                          answers[q.key] === o.v && "border-gold bg-gold/10",
                        )}
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cream/10 text-xl">{o.icon}</span>
                        <span className="text-lg font-bold">{o.label}</span>
                        <ArrowRight className="ml-auto h-5 w-5 opacity-0 transition group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button onClick={() => setStep((s) => s - 1)} className="mt-5 flex items-center gap-1 text-sm font-semibold text-cream/70 hover:text-champagne">
                      <ChevronLeft className="h-4 w-4" /> Back
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {done && (
            <div>
              <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
                <span className="chip border-gold/40 text-champagne">{questions[0].options.find((o) => o.v === answers.craving)?.label}</span>
                <span className="chip border-gold/40 text-champagne">{questions[1].options.find((o) => o.v === answers.adventure)?.label}</span>
                <span className="chip border-gold/40 text-champagne">{questions[2].options.find((o) => o.v === answers.occasion)?.label}</span>
                <span className="chip border-gold/40 text-champagne">Heat: {questions[3].options.find((o) => o.v === answers.heat)?.label}</span>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {picks.map((c, i) => (
                    <motion.article
                      key={`${c.id}-${offset}`}
                      initial={{ opacity: 0, y: 30, rotate: -2 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex flex-col rounded-[28px] border border-gold/40 bg-popcorn p-5 text-ink shadow-2xl"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="chip border-royal/30 bg-royal/5 text-royal">#{i + 1} match</span>
                        <Sparkles className="h-5 w-5 text-gold" />
                      </div>
                      <div className="mx-auto my-2 w-32">
                        <FlavorBag parts={c.parts} sticker="Royal Mix" labelText={c.name.replace(/^The /, "")} className="h-auto w-full" />
                      </div>
                      <h3 className="font-display text-2xl leading-tight font-black">{c.name}</h3>
                      <ul className="mt-2 space-y-1">
                        {c.parts.map((p) => (
                          <li key={p.flavorId} className="flex items-center gap-2 text-sm font-semibold">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: getFlavor(p.flavorId)?.visual.swatch }} />
                            <span className="w-10 tabular-nums">{p.pct}%</span> {flavorName(p.flavorId)}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-sm text-ink/70">{c.why}</p>
                      <p className="mt-1 text-xs text-caramel">
                        Picked for {cravingText[answers.craving!]}, great for {occasionText[answers.occasion!]}
                        {answers.heat === 0 ? " — zero heat, as requested." : "."}
                      </p>
                      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                        <button onClick={() => sendToBuilder(c.parts, c.name)} className="btn !px-3 !py-2.5 border border-ink/15 text-xs text-ink hover:bg-ink hover:text-cream">
                          Try This Mix
                        </button>
                        <button onClick={() => sendToBuilder(c.parts, c.name)} className="btn !px-3 !py-2.5 border border-gold bg-cream text-xs text-ink hover:bg-champagne">
                          <Wand className="h-3.5 w-3.5" /> Customize
                        </button>
                        <button
                          data-pop
                          onClick={() => {
                            addItem({ id: uid("mix"), kind: "mix", experience: "mix", name: c.name, parts: c.parts, sizeId: "regular", qty: 1, packaging: "Standard Bag", labelColor: "red" });
                            toast(`${c.name} added to your bag`);
                          }}
                          className="btn-royal col-span-2 !py-2.5 text-xs"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" /> Add to My Bag
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
              {picks.length === 0 && <p className="text-center text-cream/70">No combinations match those preferences — try a different heat level.</p>}
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  data-pop
                  onClick={() => {
                    setOffset((o) => o + 3);
                    if (offset + 3 >= ranked.length) setSeed((x) => x + 1);
                  }}
                  className="btn-gold"
                >
                  <Sparkles className="h-4 w-4" /> Generate Another
                </button>
                <button onClick={restart} className="btn-ghost-light">
                  <RotateCcw className="h-4 w-4" /> Start Over
                </button>
              </div>
              <p className="mx-auto mt-6 max-w-xl text-center text-xs text-cream/60">
                These combinations are creative suggestions. Mixes and ratios are confirmed by Kettle King before your order is finalized.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
