"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { SectionHeading, Reveal } from "./ui";

const batches = [
  { id: "batch-kettle-pour", caption: "Straight out of the kettle" },
  { id: "batch-golden", caption: "Tossed by hand" },
  { id: "batch-red-green", caption: "Color in every batch" },
];

/** Silent loop that only downloads and plays while it is on screen. */
function BatchClip({ id, caption }: { id: string; caption: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="w-[70%] shrink-0 snap-center sm:w-auto">
      <video ref={ref} src={`/videos/${id}.mp4`} poster={`/images/video/${id}.webp`} muted loop playsInline preload="none" onClick={(e) => (e.currentTarget.paused ? e.currentTarget.play() : e.currentTarget.pause())} aria-label={caption} className="aspect-[4/5] w-full cursor-pointer rounded-[24px] border-2 border-gold/70 bg-ink object-cover" />
      <figcaption className="mt-3 text-center font-display text-lg font-black">{caption}</figcaption>
    </figure>
  );
}

export function VideoShowcase() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reduce) v.play().catch(() => {});
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.45 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <section id="watch" className="relative overflow-clip bg-burgundy py-20 text-cream sm:py-28">
      <div className="stripes-gold absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="container-kk relative">
        <SectionHeading
          light
          eyebrow="The Royal Treatment"
          title={
            <>
              From the kettle <span className="gold-text">to the crown.</span>
            </>
          }
          sub="Golden kernels, freshly popped and finished with rich caramel. Turn the sound on."
        />
        <Reveal className="mx-auto mt-12 max-w-5xl">
          <div className="relative overflow-hidden rounded-[28px] border-4 border-gold shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            <video
              ref={ref}
              className="aspect-video w-full bg-ink object-cover"
              src="/videos/kettle-king-popping.mp4"
              poster="/images/video/commercial-finale.webp"
              muted={muted}
              playsInline
              loop
              preload="metadata"
              controls={false}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Kettle King gourmet popcorn commercial"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
              <button
                onClick={() => (playing ? ref.current?.pause() : ref.current?.play())}
                className="flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-ink"
                aria-label={playing ? "Pause video" : "Play video"}
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />} {playing ? "Pause" : "Play"}
              </button>
              <button
                onClick={() => setMuted((m) => !m)}
                className="flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-ink"
                aria-label={muted ? "Turn sound on" : "Mute"}
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />} {muted ? "Sound off" : "Sound on"}
              </button>
            </div>
          </div>
        </Reveal>
        <div className="mx-auto mt-14 max-w-5xl">
          <p className="script text-center text-3xl text-champagne">Real batches, real kettle</p>
          <div className="no-scrollbar -mx-5 mt-6 flex snap-x gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:px-0">
            {batches.map((b) => (
              <BatchClip key={b.id} {...b} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
