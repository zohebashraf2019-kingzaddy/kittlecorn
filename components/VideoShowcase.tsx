"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { SectionHeading, Reveal } from "./ui";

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
          sub="Golden kernels, rich caramel, bold seasonings, and gold bags with the red Kettle King crown. Turn the sound on."
        />
        <Reveal className="mx-auto mt-12 max-w-5xl">
          <div className="relative overflow-hidden rounded-[28px] border-4 border-gold shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            <video
              ref={ref}
              className="aspect-video w-full bg-ink object-cover"
              src="/videos/kettle-king-commercial.mp4"
              poster="/images/products/kettle-kernels.webp"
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
      </div>
    </section>
  );
}
