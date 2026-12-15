"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Dices, Equal, Info, RotateCcw, Send, Shuffle, ShoppingBag, Sparkles, Wand, X } from "lucide-react";
import { getFlavor, menuFlavors, testKitchenFlavors } from "@/data/flavors";
import {
  bagSizes,
  experienceOptions,
  labelColors,
  MAX_FLAVORS_PER_MIX,
  nameIdeas,
  packagingOptions,
  seasoningOptions,
  spiceOptions,
  sweetnessOptions,
  type ExperienceId,
  type LabelColorId,
} from "@/data/settings";
import type { MixBagItem, MixPart } from "@/lib/types";
import { cn, equalParts, flavorName, labelColor, normalize, randomParts, setShare, sizeName, uid } from "@/lib/utils";
import { useBag } from "./BagProvider";
import { PopcornBagPreview } from "./PopcornBagPreview";
import { FlavorBag, KernelSample } from "./popcorn/FlavorBag";
import { QtyStepper, SectionHeading } from "./ui";

interface BuilderState {
  experience: ExperienceId;
  sizeId: string;
  parts: MixPart[];
  qty: number;
  sweetness: string;
  spice: string;
  seasoning: string;
  packaging: string;
  notes: string;
  name: string;
  labelColor: LabelColorId;
}

const initial: BuilderState = {
  experience: "mix",
  sizeId: "regular",
  parts: [],
  qty: 1,
  sweetness: "Regular",
  spice: "Medium",
  seasoning: "Regular",
  packaging: "Standard Bag",
  notes: "",
  name: "",
  labelColor: "red",
};

function Step({ n, title, hint, children }: { n: number; title: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div className="relative rounded-[26px] border border-gold/30 bg-white/80 p-5 shadow-[0_10px_30px_-22px_rgba(59,29,5,0.5)] sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-black text-champagne">{n}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold tracking-[0.2em] text-caramel uppercase">Step {n}</p>
          <h3 className="font-display text-xl leading-tight font-black sm:text-2xl">{title}</h3>
          {hint && <div className="mt-1 text-sm text-ink/60">{hint}</div>}
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Pill({ active, onClick, children, className }: { active: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border-2 px-4 py-2 text-sm font-bold transition",
        active ? "border-royal bg-royal text-cream shadow-royal" : "border-ink/10 bg-white text-ink/80 hover:border-gold",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function FlavorBuilder() {
  const { addItem, replaceItem, toast, builderPreset } = useBag();
  const router = useRouter();
  const [s, setS] = useState<BuilderState>(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showConcepts, setShowConcepts] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const lastNonce = useRef(0);

  const set = <K extends keyof BuilderState>(k: K, v: BuilderState[K]) => setS((p) => ({ ...p, [k]: v }));

  const maxFlavors = s.experience === "single" ? 1 : MAX_FLAVORS_PER_MIX;
  const usesRatios = (s.experience === "mix" || s.experience === "surprise") && s.parts.length > 1;
  const selected = s.parts.map((p) => getFlavor(p.flavorId)).filter(Boolean) as NonNullable<ReturnType<typeof getFlavor>>[];
  const anySweet = selected.some((f) => f.filters.includes("sweet"));
  const anySpicy = selected.some((f) => f.heat > 0);
  const anySavory = selected.some((f) => f.filters.includes("savory") || f.filters.includes("spicy"));
  const lc = labelColor(s.labelColor);
  const size = bagSizes.find((b) => b.id === s.sizeId) ?? bagSizes[1];

  // Presets from flavor cards, quiz, and "Edit" in the bag
  useEffect(() => {
    if (!builderPreset || builderPreset.nonce === lastNonce.current) return;
    lastNonce.current = builderPreset.nonce;
    const ed = builderPreset.editing;
    if (ed) {
      setEditingId(ed.id);
      setS({
        experience: ed.experience,
        sizeId: ed.sizeId,
        parts: ed.parts,
        qty: ed.qty,
        sweetness: ed.sweetness ?? "Regular",
        spice: ed.spice ?? "Medium",
        seasoning: ed.seasoning ?? "Regular",
        packaging: ed.packaging,
        notes: ed.notes ?? "",
        name: ed.name,
        labelColor: ed.labelColor,
      });
      return;
    }
    if (builderPreset.mode === "append") {
      setS((p) => {
        const id = builderPreset.parts[0]?.flavorId;
        if (!id || p.parts.some((x) => x.flavorId === id)) return p;
        const experience = p.experience === "single" && p.parts.length ? "mix" : p.experience;
        const ids = [...p.parts.map((x) => x.flavorId), id].slice(-MAX_FLAVORS_PER_MIX);
        return { ...p, experience, parts: equalParts(ids) };
      });
      return;
    }
    setEditingId(null);
    setS((p) => ({
      ...p,
      experience: builderPreset.parts.length > 1 ? "mix" : "single",
      parts: normalize(builderPreset.parts),
      name: builderPreset.name ?? p.name,
    }));
  }, [builderPreset]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleFlavor = (id: string) => {
    setS((p) => {
      if (p.parts.some((x) => x.flavorId === id)) {
        const rest = p.parts.filter((x) => x.flavorId !== id);
        return { ...p, parts: normalize(rest) };
      }
      if (p.experience === "single") return { ...p, parts: [{ flavorId: id, pct: 100 }] };
      if (p.parts.length >= MAX_FLAVORS_PER_MIX) return p;
      return { ...p, parts: equalParts([...p.parts.map((x) => x.flavorId), id]) };
    });
  };

  const surprise = () => {
    const pool = [...menuFlavors].sort(() => Math.random() - 0.5);
    const n = 2 + Math.floor(Math.random() * 2);
    const ids = pool.slice(0, n).map((f) => f.id);
    setS((p) => ({ ...p, experience: "surprise", parts: randomParts(ids), name: p.name || nameIdeas[Math.floor(Math.random() * nameIdeas.length)] }));
  };

  const chooseExperience = (id: ExperienceId) => {
    if (id === "surprise") return surprise();
    setS((p) => ({
      ...p,
      experience: id,
      parts: id === "single" ? p.parts.slice(0, 1).map((x) => ({ ...x, pct: 100 })) : equalParts(p.parts.map((x) => x.flavorId)),
    }));
  };

  const reset = () => {
    setS(initial);
    setEditingId(null);
  };

  const buildItem = (): Omit<MixBagItem, "id"> => ({
    kind: "mix",
    experience: s.experience,
    name: s.name.trim() || (s.experience === "single" && selected[0] ? `Royal ${selected[0].name}` : "My Royal Mix"),
    parts: s.experience === "bundle" ? equalParts(s.parts.map((p) => p.flavorId)) : s.parts,
    sizeId: s.sizeId,
    qty: s.qty,
    sweetness: anySweet ? s.sweetness : undefined,
    spice: anySpicy ? s.spice : undefined,
    seasoning: anySavory ? s.seasoning : undefined,
    packaging: s.packaging,
    labelColor: s.labelColor,
    notes: s.notes.trim() || undefined,
  });

  const commit = () => {
    if (!s.parts.length) {
      toast("Pick at least one flavor first");
      document.getElementById("builder-flavors")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    const item = buildItem();
    if (editingId) {
      replaceItem({ ...item, id: editingId });
      toast(`${item.name} updated in your bag`);
    } else {
      addItem({ ...item, id: uid("mix") });
      toast(`${item.name} added to your bag`);
    }
    return true;
  };

  const goInquiry = (type: string) => {
    if (!commit()) return;
    setEditingId(null);
    router.push(`/order?type=${encodeURIComponent(type)}`);
  };

  const flavorsForPicker = showConcepts ? [...menuFlavors, ...testKitchenFlavors] : menuFlavors;
  const stickerText = s.experience === "single" && selected[0] ? selected[0].name : s.experience === "bundle" ? "Variety" : "Custom Mix";
  const labelText = s.name.trim() || (s.parts.length ? "Your Royal Mix" : "Your Name Here");

  const previewParts = useMemo(() => (s.experience === "bundle" ? equalParts(s.parts.map((p) => p.flavorId)) : s.parts), [s.parts, s.experience]);

  return (
    <section ref={sectionRef} id="build" className="relative overflow-clip bg-cream py-20 sm:py-28">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full bg-royal/10 blur-3xl" aria-hidden="true" />
      <div className="container-kk relative">
        <SectionHeading
          eyebrow="Build Your Royal Mix"
          title={
            <>
              Your Bag. Your Rules. <span className="whitespace-nowrap text-royal">Your Flavor.</span>
            </>
          }
          sub="Mix your favorites, discover unexpected combinations, and create a kettle corn experience that's uniquely yours."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* ───────── Preview ───────── */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-[32px] border border-gold/40 bg-[radial-gradient(circle_at_50%_40%,#FFFCF5_0%,#FFF5DF_45%,#F3E3B8_100%)] p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="chip border-gold/60 bg-white/80 text-ink">
                  <Sparkles className="h-3.5 w-3.5 text-gold" /> Live preview
                </span>
                <span className="chip border-ink/10 bg-white/80 text-ink/70">
                  {sizeName(s.sizeId)} · Qty {s.qty}
                </span>
              </div>
              <div className="mx-auto mt-2 w-[min(78%,330px)]">
                <PopcornBagPreview
                  parts={previewParts}
                  labelText={labelText}
                  sticker={stickerText}
                  labelBg={lc.bg}
                  labelRing={lc.ring}
                  labelInk={lc.ink}
                  darkMark={lc.id !== "black"}
                  scale={size.scale}
                />
              </div>
              {/* proportion bar */}
              <div className="mt-2">
                <div className="flex h-3 overflow-hidden rounded-full bg-ink/10">
                  {previewParts.map((p) => (
                    <motion.div key={p.flavorId} layout className="h-full" style={{ background: getFlavor(p.flavorId)?.visual.swatch }} animate={{ width: `${p.pct}%` }} transition={{ type: "spring", stiffness: 160, damping: 22 }} />
                  ))}
                </div>
                <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-semibold text-ink/75">
                  {previewParts.map((p) => (
                    <li key={p.flavorId} className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: getFlavor(p.flavorId)?.visual.swatch }} />
                      {s.experience === "bundle" ? "" : `${p.pct}% `}
                      {flavorName(p.flavorId)}
                    </li>
                  ))}
                </ul>
              </div>
              {s.experience === "bundle" && s.parts.length > 0 && (
                <div className="mt-4 flex justify-center gap-2">
                  {s.parts.map((p) => (
                    <FlavorBag key={p.flavorId} flavorId={p.flavorId} className="h-24 w-auto" />
                  ))}
                </div>
              )}
            </div>
            <p className="mt-3 flex items-start gap-2 px-2 text-xs text-ink/60">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Bag and label are a digital preview. Kettle King reviews every custom request and confirms what&apos;s possible.
            </p>
          </div>

          {/* ───────── Controls ───────── */}
          <div className="flex flex-col gap-5">
            {editingId && (
              <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-gold bg-champagne/40 px-4 py-3 text-sm font-semibold">
                Editing a mix from your bag
                <button onClick={reset} className="flex items-center gap-1 text-xs underline">
                  <X className="h-3.5 w-3.5" /> Stop editing
                </button>
              </div>
            )}

            <Step n={1} title="Choose Your Experience">
              <div className="grid grid-cols-2 gap-3">
                {experienceOptions.map((o) => {
                  const active = s.experience === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => chooseExperience(o.id)}
                      aria-pressed={active}
                      data-pop={o.id === "surprise" ? true : undefined}
                      className={cn(
                        "relative rounded-2xl border-2 p-4 text-left transition",
                        active ? "border-royal bg-royal/5 shadow-royal" : "border-ink/10 bg-white hover:border-gold",
                      )}
                    >
                      {o.id === "surprise" ? <Dices className="h-5 w-5 text-royal" /> : o.id === "bundle" ? <ShoppingBag className="h-5 w-5 text-royal" /> : o.id === "single" ? <Sparkles className="h-5 w-5 text-royal" /> : <Wand className="h-5 w-5 text-royal" />}
                      <p className="mt-2 font-display text-[17px] leading-tight font-black">{o.title}</p>
                      <p className="mt-0.5 text-xs text-ink/60">{o.text}</p>
                      {active && (
                        <span className="absolute top-3 right-3 grid h-6 w-6 place-items-center rounded-full bg-royal text-cream">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {s.experience === "surprise" && (
                <button onClick={surprise} className="mt-3 btn-gold !py-2.5 text-xs" data-pop>
                  <Dices className="h-4 w-4" /> Surprise me again
                </button>
              )}
            </Step>

            <Step n={2} title="Select Your Bag Size" hint="Demonstration sizes — all subject to availability until confirmed by Kettle King.">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {bagSizes.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => set("sizeId", b.id)}
                    aria-pressed={s.sizeId === b.id}
                    className={cn("rounded-2xl border-2 px-3 py-3 text-left transition", s.sizeId === b.id ? "border-royal bg-royal/5" : "border-ink/10 bg-white hover:border-gold")}
                  >
                    <p className="text-sm font-bold">{b.name}</p>
                    <p className="text-[11px] text-ink/55">{b.note}</p>
                    <p className="mt-1 text-[10px] font-bold tracking-wide text-caramel uppercase">{b.confirmed ? "Available" : "Subject to availability"}</p>
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-sm font-semibold">Quantity</span>
                <QtyStepper value={s.qty} onChange={(v) => set("qty", v)} />
              </div>
            </Step>

            <div id="builder-flavors">
              <Step
                n={3}
                title="Choose Your Flavors"
                hint={
                  s.experience === "single"
                    ? "Pick one flavor."
                    : `Pick up to ${MAX_FLAVORS_PER_MIX} flavors · ${s.parts.length}/${MAX_FLAVORS_PER_MIX} selected. Tap again to remove.`
                }
              >
                <div className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4">
                  {flavorsForPicker.map((f) => {
                    const on = s.parts.some((p) => p.flavorId === f.id);
                    const full = !on && s.experience !== "single" && s.parts.length >= maxFlavors;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleFlavor(f.id)}
                        disabled={full}
                        aria-pressed={on}
                        className="group flex flex-col items-center text-center disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <span
                          className={cn(
                            "relative grid aspect-square w-[78px] place-items-center rounded-full border-[3px] bg-white transition duration-300 sm:w-[86px]",
                            on ? "scale-105 shadow-royal" : "border-transparent shadow-sm group-hover:scale-105 group-hover:border-gold/60",
                          )}
                          style={{ borderColor: on ? f.visual.swatch : undefined, background: `radial-gradient(circle, ${f.visual.swatch}26, #fff 70%)` }}
                        >
                          <KernelSample flavorId={f.id} className="h-[88%] w-[88%]" />
                          <AnimatePresence>
                            {on && (
                              <motion.span
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0 }}
                                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                className="absolute -top-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-royal text-cream ring-2 ring-white"
                              >
                                <Check className="h-4 w-4" strokeWidth={3} />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                        <span className={cn("mt-1.5 text-[12px] leading-tight font-bold", on ? "text-royal" : "text-ink/80")}>{f.name}</span>
                        {f.collection === "test-kitchen" && <span className="text-[9px] font-bold text-caramel uppercase">Concept</span>}
                      </button>
                    );
                  })}
                </div>
                <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs font-semibold text-ink/70">
                  <input type="checkbox" checked={showConcepts} onChange={(e) => setShowConcepts(e.target.checked)} className="h-4 w-4 accent-royal" />
                  Show Test Kitchen concepts (availability on request)
                </label>
              </Step>
            </div>

            {(s.experience === "mix" || s.experience === "surprise") && (
              <Step n={4} title="Customize Your Flavor Ratio" hint="Drag a slider — the others rebalance so your mix always totals 100%.">
                {s.parts.length < 2 ? (
                  <p className="rounded-2xl border-2 border-dashed border-gold/50 bg-cream/60 p-4 text-sm text-ink/70">Add at least two flavors to fine-tune your ratio.</p>
                ) : (
                  <div className="space-y-4">
                    {s.parts.map((p) => {
                      const f = getFlavor(p.flavorId);
                      if (!f) return null;
                      return (
                        <div key={p.flavorId}>
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <label htmlFor={`r-${p.flavorId}`} className="flex items-center gap-2 text-sm font-bold">
                              <span className="h-3 w-3 rounded-full" style={{ background: f.visual.swatch }} />
                              {f.name}
                            </label>
                            <div className="flex items-center gap-2">
                              <span className="w-12 text-right font-display text-lg font-black tabular-nums">{p.pct}%</span>
                              <button onClick={() => toggleFlavor(p.flavorId)} className="grid h-7 w-7 place-items-center rounded-full text-ink/50 hover:bg-royal/10 hover:text-royal" aria-label={`Remove ${f.name}`}>
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                          <input
                            id={`r-${p.flavorId}`}
                            type="range"
                            min={5}
                            max={100 - 5 * (s.parts.length - 1)}
                            step={1}
                            value={p.pct}
                            onChange={(e) => set("parts", setShare(s.parts, p.flavorId, Number(e.target.value)))}
                            className="kk-range w-full"
                            style={{ ["--track" as string]: f.visual.swatch, ["--val" as string]: `${((p.pct - 5) / (95 - 5 * (s.parts.length - 1))) * 100}%` }}
                            aria-valuetext={`${p.pct} percent ${f.name}`}
                          />
                        </div>
                      );
                    })}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button className="chip border-ink/15 bg-white px-3.5 py-2 text-xs hover:border-gold" onClick={() => set("parts", equalParts(s.parts.map((p) => p.flavorId)))}>
                        <Equal className="h-3.5 w-3.5" /> Equal Mix
                      </button>
                      <button className="chip border-ink/15 bg-white px-3.5 py-2 text-xs hover:border-gold" onClick={() => set("parts", randomParts(s.parts.map((p) => p.flavorId)))} data-pop>
                        <Shuffle className="h-3.5 w-3.5" /> Randomize
                      </button>
                      <button className="chip border-ink/15 bg-white px-3.5 py-2 text-xs hover:border-gold" onClick={() => set("parts", [])}>
                        <RotateCcw className="h-3.5 w-3.5" /> Reset
                      </button>
                      <button className="chip border-ink/15 bg-white px-3.5 py-2 text-xs hover:border-royal hover:text-royal" onClick={() => set("parts", normalize(s.parts.slice(0, -1)))}>
                        <X className="h-3.5 w-3.5" /> Remove Flavor
                      </button>
                    </div>
                  </div>
                )}
                <p className="mt-4 text-xs text-ink/55">Flavor ratios are preferences, subject to production feasibility and owner confirmation.</p>
              </Step>
            )}

            <Step n={s.experience === "mix" || s.experience === "surprise" ? 5 : 4} title="Customize Your Taste" hint="Optional — only the options that fit your flavors are shown.">
              <div className="space-y-4">
                {anySweet && (
                  <fieldset>
                    <legend className="field-label">Sweetness</legend>
                    <div className="flex flex-wrap gap-2">
                      {sweetnessOptions.map((o) => (
                        <Pill key={o} active={s.sweetness === o} onClick={() => set("sweetness", o)}>
                          {o}
                        </Pill>
                      ))}
                    </div>
                  </fieldset>
                )}
                {anySpicy && (
                  <fieldset>
                    <legend className="field-label">Spice Level</legend>
                    <div className="flex flex-wrap gap-2">
                      {spiceOptions.map((o) => (
                        <Pill key={o} active={s.spice === o} onClick={() => set("spice", o)}>
                          {o}
                        </Pill>
                      ))}
                    </div>
                  </fieldset>
                )}
                {anySavory && (
                  <fieldset>
                    <legend className="field-label">Seasoning</legend>
                    <div className="flex flex-wrap gap-2">
                      {seasoningOptions.map((o) => (
                        <Pill key={o} active={s.seasoning === o} onClick={() => set("seasoning", o)}>
                          {o}
                        </Pill>
                      ))}
                    </div>
                  </fieldset>
                )}
                <fieldset>
                  <legend className="field-label">Packaging Preference</legend>
                  <div className="flex flex-wrap gap-2">
                    {packagingOptions.map((o) => (
                      <Pill key={o} active={s.packaging === o} onClick={() => set("packaging", o)}>
                        {o}
                      </Pill>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="mix-notes" className="field-label">
                    Special requests
                  </label>
                  <textarea id="mix-notes" rows={3} maxLength={600} className="field" placeholder="Event colors, extra drizzle, party favor tags…" value={s.notes} onChange={(e) => set("notes", e.target.value)} />
                </div>
                <p className="text-xs text-ink/55">Custom preparation and packaging requests require confirmation from Kettle King.</p>
              </div>
            </Step>

            <Step n={s.experience === "mix" || s.experience === "surprise" ? 6 : 5} title="Name Your Creation" hint="Your name appears on the digital bag label.">
              <input className="field font-display text-lg font-bold" maxLength={32} placeholder="e.g. The Reno Crunch" value={s.name} onChange={(e) => set("name", e.target.value)} aria-label="Custom mix name" />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {nameIdeas.map((n) => (
                  <button key={n} onClick={() => set("name", n)} className="chip border-gold/40 bg-cream text-ink/75 hover:border-gold">
                    {n}
                  </button>
                ))}
              </div>
              <p className="field-label mt-5">Label color</p>
              <div className="flex flex-wrap gap-3">
                {labelColors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => set("labelColor", c.id)}
                    aria-pressed={s.labelColor === c.id}
                    aria-label={`${c.name} label`}
                    className={cn("flex flex-col items-center gap-1 text-[11px] font-bold", s.labelColor === c.id ? "text-ink" : "text-ink/55")}
                  >
                    <span className={cn("grid h-11 w-11 place-items-center rounded-full border-4 transition", s.labelColor === c.id ? "scale-110 shadow-lg" : "")} style={{ background: c.bg, borderColor: c.ring }}>
                      {s.labelColor === c.id && <Check className="h-4 w-4" style={{ color: c.ink }} strokeWidth={3} />}
                    </span>
                    {c.name}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-ink/55">Label customization is a visual preview and a request for the business owner to review.</p>
            </Step>

            <Step n={s.experience === "mix" || s.experience === "surprise" ? 7 : 6} title="Review Your Creation">
              <div className="rounded-2xl bg-cream p-4">
                <p className="font-display text-2xl font-black">{s.name.trim() || "My Royal Mix"}</p>
                <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-bold text-caramel uppercase">Experience</dt>
                    <dd>{experienceOptions.find((e) => e.id === s.experience)?.title}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-caramel uppercase">Bag size · Quantity</dt>
                    <dd>
                      {sizeName(s.sizeId)} · {s.qty}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold text-caramel uppercase">Flavors</dt>
                    <dd>
                      {s.parts.length
                        ? s.experience === "bundle"
                          ? s.parts.map((p) => flavorName(p.flavorId)).join(", ")
                          : s.parts.map((p) => `${p.pct}% ${flavorName(p.flavorId)}`).join(" · ")
                        : <span className="text-royal">No flavors selected yet</span>}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-caramel uppercase">Packaging · Label</dt>
                    <dd>
                      {s.packaging} · {lc.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold text-caramel uppercase">Taste</dt>
                    <dd>
                      {[anySweet && `Sweetness ${s.sweetness}`, anySpicy && `Spice ${s.spice}`, anySavory && `Seasoning ${s.seasoning}`].filter(Boolean).join(" · ") || "Standard"}
                    </dd>
                  </div>
                  {s.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-bold text-caramel uppercase">Special instructions</dt>
                      <dd>{s.notes}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold text-caramel uppercase">Estimated pricing</dt>
                    <dd className="font-semibold">{size.confirmed && size.price != null ? `$${size.price} per bag` : "Price confirmed upon request"}</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button onClick={commit} data-pop className="btn-royal">
                  <ShoppingBag className="h-4 w-4" /> {editingId ? "Update in My Bag" : "Add to My Bag"}
                </button>
                <button
                  onClick={() => {
                    reset();
                    document.getElementById("build")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-outline"
                >
                  <Sparkles className="h-4 w-4" /> Create Another Mix
                </button>
                <button onClick={() => goInquiry(s.sizeId === "bulk" ? "Bulk Order" : "Custom Popcorn Mix")} className="btn-gold">
                  Request a Quote
                </button>
                <button onClick={() => goInquiry("Custom Popcorn Mix")} className="btn bg-ink text-cream hover:bg-burgundy">
                  <Send className="h-4 w-4" /> Send My Order Inquiry
                </button>
              </div>
              <p className="mt-4 rounded-2xl border border-gold/50 bg-champagne/25 p-3 text-xs font-semibold text-ink/80">
                Custom mixes are subject to availability. Kettle King will confirm your order, pricing, and pickup arrangements before payment is required.
              </p>
            </Step>
          </div>
        </div>
      </div>

      {/* compact sticky summary (mobile) */}
      <AnimatePresence>
        {inView && s.parts.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-3 bottom-[76px] z-30 flex items-center gap-3 rounded-2xl border border-gold/60 bg-ink/95 p-2.5 pl-4 text-cream shadow-2xl backdrop-blur lg:hidden"
          >
            <div className="flex -space-x-2">
              {s.parts.map((p) => (
                <span key={p.flavorId} className="h-6 w-6 rounded-full ring-2 ring-ink" style={{ background: getFlavor(p.flavorId)?.visual.swatch }} />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{s.name.trim() || "My Royal Mix"}</p>
              <p className="truncate text-[11px] text-cream/70">
                {s.experience === "bundle" ? `${s.parts.length} flavors` : s.parts.map((p) => `${p.pct}% ${flavorName(p.flavorId)}`).join(" · ")}
              </p>
            </div>
            <button onClick={commit} className="rounded-xl bg-gold px-3 py-2 text-xs font-black text-ink" data-pop>
              {editingId ? "Update" : "Add"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
