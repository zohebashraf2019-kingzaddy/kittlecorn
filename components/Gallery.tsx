"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import { GALLERY_PREVIEW_COUNT, galleryItems } from "@/data/gallery";
import { business } from "@/data/business";
import { InstagramIcon } from "./icons";
import { Reveal, SectionHeading } from "./ui";

function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  const item = galleryItems[index];
  const [zoom, setZoom] = useState(false);
  const [dir, setDir] = useState(0);

  useEffect(() => setZoom(false), [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") (setDir(1), onNav(1));
      if (e.key === "ArrowLeft") (setDir(-1), onNav(-1));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  const go = (d: 1 | -1) => {
    setDir(d);
    onNav(d);
  };

  return createPortal(
    <motion.div className="fixed inset-0 z-[95] flex flex-col bg-ink/95 text-cream backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Gallery viewer">
      <div className="flex items-center justify-between gap-3 p-4">
        <p className="text-sm text-cream/80">
          {index + 1} / {galleryItems.length} · {item.caption}
        </p>
        <div className="flex gap-2">
          {item.type === "image" && (
            <button onClick={() => setZoom((z) => !z)} className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 hover:bg-cream/20" aria-label={zoom ? "Zoom out" : "Zoom in"}>
              {zoom ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
            </button>
          )}
          <button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 hover:bg-cream/20" aria-label="Close viewer">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={item.id}
            custom={dir}
            initial={{ x: dir * 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: dir * -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            drag={zoom ? true : "x"}
            dragConstraints={zoom ? { left: -400, right: 400, top: -300, bottom: 300 } : { left: 0, right: 0 }}
            dragElastic={zoom ? 0.2 : 0.6}
            onDragEnd={(_, info) => {
              if (zoom) return;
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className="absolute inset-0 flex items-center justify-center px-4 pb-6"
          >
            {item.type === "video" ? (
              <video src={item.src} poster={item.poster} controls autoPlay playsInline className="max-h-full max-w-full rounded-2xl" />
            ) : (
              <motion.div className="relative h-full w-full" animate={{ scale: zoom ? 2 : 1 }} transition={{ type: "spring", stiffness: 200, damping: 25 }} onDoubleClick={() => setZoom((z) => !z)}>
                <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" draggable={false} />
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
        <button onClick={() => go(-1)} className="absolute top-1/2 left-3 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 hover:bg-cream/25 sm:grid" aria-label="Previous">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={() => go(1)} className="absolute top-1/2 right-3 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 hover:bg-cream/25 sm:grid" aria-label="Next">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <p className="pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-xs text-cream/50 sm:hidden">Swipe to browse · double-tap to zoom</p>
    </motion.div>,
    document.body,
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? galleryItems : galleryItems.slice(0, GALLERY_PREVIEW_COUNT);
  const toggle = () => {
    if (expanded) document.getElementById("gallery")?.scrollIntoView({ block: "start" });
    setExpanded((e) => !e);
  };
  const nav = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + galleryItems.length) % galleryItems.length)), []);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="gallery" className="bg-popcorn py-20 sm:py-28">
      <div className="container-kk">
        <SectionHeading eyebrow="Gallery" title={<>Life Behind <span className="text-royal">the Pop</span></>} sub="Our flavors up close, the bags they come in, and the King out and about." />
        <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {shown.map((g, i) => (
            <Reveal key={g.id} delay={(i % 4) * 0.05} className="break-inside-avoid">
              <button onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-3xl border border-gold/30 bg-cream text-left shadow-[0_10px_30px_-20px_rgba(59,29,5,0.6)]" aria-label={`Open ${g.caption}`}>
                <Image
                  src={g.type === "video" ? g.poster ?? g.src : g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                {g.type === "video" && (
                  <span className="absolute inset-0 grid place-items-center bg-ink/20">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-royal text-cream shadow-royal ring-4 ring-gold transition group-hover:scale-110">
                      <Play className="h-6 w-6 fill-current" />
                    </span>
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/85 to-transparent p-3 pt-10 text-sm font-semibold text-cream opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  {g.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        {galleryItems.length > GALLERY_PREVIEW_COUNT && (
          <div className="mt-8 text-center">
            <button onClick={toggle} aria-expanded={expanded} className="btn-gold !px-8 !py-4 text-[15px]">
              {expanded ? (
                <>
                  Show fewer <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Click here to see more <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        <Reveal className="mt-14 flex flex-col items-center gap-4 rounded-[32px] bg-ink p-8 text-center text-cream sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="script text-2xl text-champagne">Follow Our Popcorn Adventures</p>
            <p className="mt-1 text-cream/75">New flavors, market dates, and behind-the-scenes batches.</p>
          </div>
          <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn bg-gradient-to-r from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white shadow-lg hover:brightness-110">
            <InstagramIcon className="h-5 w-5" /> {business.instagramHandle}
          </a>
        </Reveal>
      </div>
      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onNav={nav} />}</AnimatePresence>
    </section>
  );
}
