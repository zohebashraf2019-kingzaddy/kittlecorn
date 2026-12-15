"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Gift, Send, ShoppingBag, X } from "lucide-react";
import { menuFlavors } from "@/data/flavors";
import { christmasSpecial, giftInquiryOptions, isPromotionActive } from "@/data/promotions";
import { useBag } from "./BagProvider";
import { FlavorBag } from "./popcorn/FlavorBag";
import { QtyStepper, Reveal, SectionHeading } from "./ui";
import { cn, flavorName, money, uid } from "@/lib/utils";

function GiftBoxArt({ flavorIds }: { flavorIds: (string | null)[] }) {
  const filled = flavorIds.filter(Boolean).length;
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-md select-none" aria-label={`Gift box with ${filled} of 3 bags selected`} role="img">
      {/* back wall */}
      <div className="absolute inset-x-[8%] top-[30%] bottom-[8%] rounded-t-lg bg-gradient-to-b from-[#e9dcc4] to-[#cdbb9c] shadow-inner" />
      {/* bags */}
      <div className="absolute inset-x-[11%] top-[4%] bottom-[22%] flex items-end justify-center gap-[2%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative flex h-full w-[31%] items-end justify-center">
            <AnimatePresence>
              {flavorIds[i] && (
                <motion.div
                  key={flavorIds[i]}
                  initial={reduce ? { opacity: 0 } : { y: -160, opacity: 0, rotate: i === 1 ? 0 : i === 0 ? -14 : 14 }}
                  animate={{ y: 0, opacity: 1, rotate: i === 1 ? 0 : i === 0 ? -5 : 5 }}
                  exit={{ y: -80, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 14 }}
                  className="w-full"
                >
                  <FlavorBag flavorId={flavorIds[i]!} className="h-auto w-full drop-shadow-xl" />
                </motion.div>
              )}
            </AnimatePresence>
            {!flavorIds[i] && <span className="mb-[38%] grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-caramel/50 text-sm font-black text-caramel/70">{i + 1}</span>}
          </div>
        ))}
      </div>
      {/* front panel */}
      <div className="absolute inset-x-[4%] bottom-0 h-[34%] overflow-hidden rounded-b-xl rounded-t-sm bg-gradient-to-b from-white to-[#efe6d6] shadow-[0_30px_40px_-20px_rgba(59,29,5,0.5)]">
        <div className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2 bg-[repeating-linear-gradient(135deg,#C81016_0_10px,#fff_10px_20px)]" />
        <div className="absolute top-1/2 left-1/2 grid h-[78%] aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-gold bg-white shadow-md">
          <Image src="/images/logo/kettle-king-mark.png" alt="" width={90} height={58} className="w-[72%]" />
        </div>
      </div>
      {/* lid */}
      <motion.div
        className="absolute inset-x-[1%] top-[20%] z-10 h-[16%] origin-bottom-left rounded-md bg-gradient-to-b from-white to-[#eee3cf] shadow-lg"
        animate={filled ? { y: "-150%", x: "-6%", rotate: -14, opacity: 0.0 } : { y: "0%", x: "0%", rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
      >
        <div className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2 bg-[repeating-linear-gradient(135deg,#C81016_0_10px,#fff_10px_20px)]" />
        <div className="absolute -top-[85%] left-1/2 h-[95%] w-[40%] -translate-x-1/2">
          <span className="absolute bottom-0 left-0 h-full w-1/2 origin-bottom-right -rotate-[28deg] rounded-[60%_10%_60%_10%] bg-[repeating-linear-gradient(135deg,#C81016_0_8px,#fff_8px_16px)] shadow" />
          <span className="absolute right-0 bottom-0 h-full w-1/2 origin-bottom-left rotate-[28deg] rounded-[10%_60%_10%_60%] bg-[repeating-linear-gradient(45deg,#C81016_0_8px,#fff_8px_16px)] shadow" />
        </div>
      </motion.div>
      {/* sparkle when complete */}
      <AnimatePresence>
        {filled === 3 && (
          <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="absolute -top-2 right-2 z-20 rounded-full bg-gold px-3 py-1 text-xs font-black text-ink shadow-lg">
            Box complete! ✨
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GiftBoxBuilder() {
  const { addItem, replaceItem, toast, giftPreset } = useBag();
  const router = useRouter();
  const promo = christmasSpecial;
  const [active, setActive] = useState(() => isPromotionActive(promo));
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [qty, setQty] = useState(1);
  const [pickupDate, setPickupDate] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const lastNonce = useRef(0);

  useEffect(() => setActive(isPromotionActive(promo)), [promo]);

  useEffect(() => {
    if (!giftPreset || giftPreset.nonce === lastNonce.current) return;
    lastNonce.current = giftPreset.nonce;
    const g = giftPreset.editing;
    setEditingId(g.id);
    setSlots([g.flavorIds[0] ?? null, g.flavorIds[1] ?? null, g.flavorIds[2] ?? null]);
    setRecipient(g.recipient ?? "");
    setMessage(g.message ?? "");
    setQty(g.qty);
    setPickupDate(g.pickupDate ?? "");
  }, [giftPreset]);

  const pick = (id: string) => {
    setError("");
    setSlots((s) => {
      const i = s.indexOf(null);
      if (i === -1) return [s[1], s[2], id];
      const next = [...s];
      next[i] = id;
      return next;
    });
  };
  const clearSlot = (i: number) => setSlots((s) => s.map((x, j) => (j === i ? null : x)));

  const commit = () => {
    if (slots.some((s) => !s)) {
      setError("Choose three flavors to complete your gift box.");
      return false;
    }
    const item = {
      kind: "giftbox" as const,
      promoId: promo.id,
      flavorIds: slots as string[],
      recipient: recipient.trim() || undefined,
      message: message.trim() || undefined,
      pickupDate: pickupDate || undefined,
      qty,
      unitPrice: promo.price,
    };
    if (editingId) {
      replaceItem({ ...item, id: editingId });
      toast("Gift box updated");
    } else {
      addItem({ ...item, id: uid("gift") });
      toast("Holiday gift box added");
    }
    setEditingId(null);
    setSlots([null, null, null]);
    setRecipient("");
    setMessage("");
    setQty(1);
    return true;
  };

  return (
    <section id="gifts" className="relative overflow-clip bg-popcorn py-20 sm:py-28">
      <div className="container-kk">
        <SectionHeading
          eyebrow="Gift Boxes"
          title={
            <>
              Give the Gift of <span className="text-royal">Gourmet Popcorn</span>
            </>
          }
          sub="Hand-popped, beautifully boxed, and made for the people you love."
        />

        {active ? (
          <div className="mt-12 overflow-hidden rounded-[36px] border-4 border-gold bg-royal text-cream shadow-royal">
            <div className="awning h-8" aria-hidden="true" />
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <Reveal>
                  <p className="script text-3xl text-champagne">{promo.eyebrow}</p>
                  <h3 className="mt-1 font-display text-5xl leading-none font-black sm:text-7xl">
                    3 BAGS <span className="gold-text">FOR $25</span>
                  </h3>
                  <ul className="mt-4 space-y-1 text-cream/90">
                    {promo.details.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="text-gold">♛</span> {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <div className="mt-8 rounded-[28px] bg-[radial-gradient(circle_at_50%_30%,#FFF5DF,#F3E3B8)] p-6">
                  <GiftBoxArt flavorIds={slots} />
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {slots.map((s, i) => (
                      <div key={i} className={cn("relative rounded-2xl border-2 p-2.5 text-center text-ink", s ? "border-royal bg-white" : "border-dashed border-caramel/40 bg-white/50")}>
                        <p className="text-[10px] font-black tracking-wider text-caramel uppercase">Bag {i + 1}</p>
                        <p className="truncate text-xs font-bold">{s ? flavorName(s) : "Choose…"}</p>
                        {s && (
                          <button onClick={() => clearSlot(i)} className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-cream" aria-label={`Remove bag ${i + 1}`}>
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] bg-popcorn p-5 text-ink sm:p-7">
                {editingId && <p className="mb-3 rounded-xl bg-champagne/50 px-3 py-2 text-xs font-bold">Editing a gift box from your bag</p>}
                <p className="font-display text-xl font-black">Pick any three flavors</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {menuFlavors.map((f) => {
                    const count = slots.filter((s) => s === f.id).length;
                    return (
                      <button key={f.id} onClick={() => pick(f.id)} data-pop className={cn("chip px-3 py-2 text-[13px] transition hover:-translate-y-0.5", count ? "border-royal bg-royal/5 text-royal" : "border-ink/10 bg-white text-ink hover:border-gold")}>
                        <span className="h-3 w-3 rounded-full" style={{ background: f.visual.swatch }} />
                        {f.name}
                        {count > 0 && <span className="rounded-full bg-royal px-1.5 text-[10px] text-cream">×{count}</span>}
                      </button>
                    );
                  })}
                </div>
                {error && <p className="field-error mt-2">{error}</p>}

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="gift-recipient">
                      Gift recipient name
                    </label>
                    <input id="gift-recipient" className="field" maxLength={80} value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Grandma Rose" />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="gift-date">
                      Requested pickup date
                    </label>
                    <input id="gift-date" type="date" className="field" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="gift-msg">
                      Personalized gift message
                    </label>
                    <textarea id="gift-msg" rows={2} maxLength={300} className="field" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Merry Christmas from our family to yours!" />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl bg-cream p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">Boxes</span>
                    <QtyStepper value={qty} onChange={setQty} />
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-caramel uppercase">Total</p>
                    <p className="font-display text-3xl font-black text-royal">{money(promo.price * qty)}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <button onClick={commit} data-pop className="btn-royal">
                    <ShoppingBag className="h-4 w-4" /> {editingId ? "Update Gift Box" : "Add to Bag"}
                  </button>
                  <button
                    onClick={() => {
                      if (commit()) router.push("/order?type=Gift%20Box");
                    }}
                    className="btn-gold"
                  >
                    <Send className="h-4 w-4" /> Request Gift Box
                  </button>
                </div>
                <p className="mt-3 text-xs text-ink/60">Holiday special available through December 25, 2026. Kettle King confirms availability and pickup before payment.</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 rounded-[32px] border-2 border-dashed border-gold/60 bg-cream p-10 text-center">
            <Gift className="mx-auto h-10 w-10 text-royal" />
            <p className="mt-3 font-display text-2xl font-black">Seasonal gift specials return soon.</p>
            <p className="mt-1 text-ink/70">Custom gift boxes are always available by request — choose an option below.</p>
          </div>
        )}

        <div className="mt-16">
          <Reveal>
            <h3 className="text-center font-display text-3xl font-black">Gifts for every occasion</h3>
            <p className="mt-2 text-center text-ink/65">Tell us what you have in mind — Kettle King will follow up with options and pricing.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {giftInquiryOptions.map((g, i) => (
              <Reveal key={g.id} delay={i * 0.05}>
                <Link href={`/order?type=${encodeURIComponent(g.id === "wedding" ? "Wedding" : g.id === "corporate" || g.id === "employee" ? "Corporate Event" : g.id === "birthday" ? "Birthday Party" : "Gift Box")}&note=${encodeURIComponent(g.title)}`} className="group flex h-full items-center gap-4 rounded-3xl border border-gold/30 bg-white p-5 transition hover:-translate-y-1 hover:border-gold hover:shadow-soft">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-royal text-cream shadow-royal">
                    <Gift className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-black">{g.title}</span>
                    <span className="block text-sm text-ink/60">{g.blurb}</span>
                    <span className="mt-1 block text-xs font-bold text-caramel">Pricing on request</span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-royal transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
