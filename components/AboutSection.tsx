import Image from "next/image";
import { HandHeart, House, Users } from "lucide-react";
import { Reveal } from "./ui";
import { CrownIcon } from "./icons";
import { owner } from "@/data/about";

const highlights = [
  { icon: House, title: "Locally Made", text: "Hand-popped in small batches in Sparks, Nevada." },
  { icon: Users, title: "Family Owned", text: "A family business serving neighbors across Northern Nevada." },
  { icon: HandHeart, title: "Community Focused", text: "Markets, school events, and fundraisers that give back." },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-clip bg-popcorn py-20 sm:py-28">
      <div className="container-kk grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto grid max-w-lg grid-cols-5 gap-4">
            <div className="col-span-3 overflow-hidden rounded-[28px] border-4 border-white shadow-soft">
              <Image src="/images/gallery/reno-arch-booth.webp" alt="Kettle King booth beneath the Reno Arch" width={1600} height={1104} sizes="(min-width:1024px) 640px, 60vw" className="aspect-[3/4] h-full w-full object-cover object-[33%_50%]" />
            </div>
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <div className="overflow-hidden rounded-[24px] border-4 border-white bg-white shadow-soft">
                <Image src="/images/gallery/kettle-king-character.webp" alt="Illustrated Kettle King character wearing a crown" width={900} height={1203} sizes="200px" className="h-auto w-full" />
              </div>
              <div className="overflow-hidden rounded-[24px] border-4 border-white shadow-soft">
                <Image src="/images/flavors/chile-lime.webp" alt="Close-up of Chile Lime kettle corn" width={700} height={700} sizes="200px" className="aspect-square h-auto w-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-4 rotate-[-6deg] rounded-2xl bg-royal px-5 py-3 text-cream shadow-royal">
              <p className="script text-xl leading-none">Every Kernel</p>
              <p className="font-display text-lg leading-tight font-black">Deserves a Crown.</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <p className="eyebrow">
            <CrownIcon className="h-3.5 w-5" /> About Us
          </p>
          <h2 className="section-title mt-3">
            Small Business. <span className="text-royal">Big Flavor.</span>
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/80">
            <p>At Kettle King of Nevada, we believe every great moment deserves a great snack.</p>
            <p>Based in Sparks, Nevada, our family-owned business brings hand-popped gourmet kettle corn to communities throughout Northern Nevada.</p>
            <p>From traditional sweet and salty kettle corn to creative, bold flavors, we love giving our customers something new to discover.</p>
            <p>
              Whether we&apos;re setting up at a local farmers market or helping a school raise money, we&apos;re proud to be part of the community we call home.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-3xl border border-gold/40 bg-cream p-4">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-royal text-cream shadow-royal">
                  <h.icon className="h-5 w-5" />
                </span>
                <p className="mt-3 font-display text-lg font-black">{h.title}</p>
                <p className="text-sm text-ink/65">{h.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="container-kk mt-20">
        <OwnerCard />
      </div>
    </section>
  );
}

function OwnerCard() {
  const ready = owner.bio.length > 0;
  return (
    <Reveal className="mx-auto grid max-w-5xl items-center gap-8 rounded-[32px] border border-gold/40 bg-cream p-6 sm:p-10 md:grid-cols-[320px_1fr]">
      <div className="relative mx-auto aspect-[5/6] w-full max-w-xs overflow-hidden rounded-[28px] border-4 border-gold bg-popcorn">
        {owner.photo ? (
          <Image src={owner.photo} alt={owner.name || "The family behind Kettle King of Nevada at their booth"} fill sizes="320px" className="object-cover" />
        ) : (
          <span className="grid h-full w-full place-items-center">
            <CrownIcon className="h-16 w-24" />
          </span>
        )}
      </div>
      <div className="text-center md:text-left">
        <h3 className="font-display text-3xl font-black sm:text-4xl">{owner.name || "Meet the Family"}</h3>
        <p className="mt-1 font-semibold text-caramel">{owner.role}</p>
        {ready ? (
          <div className="mt-4 space-y-3 text-ink/80">
            {owner.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {owner.tagline && <p className="script pt-2 text-2xl text-royal sm:text-3xl">{owner.tagline}</p>}
          </div>
        ) : (
          <>
            <p className="script mt-4 text-3xl text-royal">Bio coming soon</p>
            <p className="mt-2 text-ink/70">The story behind the crown is on its way. Check back soon.</p>
          </>
        )}
      </div>
    </Reveal>
  );
}
