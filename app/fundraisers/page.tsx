import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Download, Phone } from "lucide-react";
import { fundraising } from "@/data/fundraisers";
import { business, links } from "@/data/business";
import { FundraisingCalculator, AnimatedNumber } from "@/components/FundraisingCalculator";
import { FundraiserForm } from "@/components/forms/FundraiserForm";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Popcorn Fundraisers in Reno & Sparks — 45% Fundraiser Profit",
  description:
    "Kettle King popcorn fundraisers for Northern Nevada schools, teams, churches, clubs and nonprofits. Your organization earns 45% of every bag sold. Estimate your earnings and start your fundraiser.",
  alternates: { canonical: "/fundraisers" },
};

const Rule = ({ double = false }: { double?: boolean }) => <div className={double ? "my-3 border-y-[3px] border-double border-ink py-[1px]" : "my-3 border-t-2 border-ink"} />;

export default function FundraisersPage() {
  return (
    <div className="paper-grain bg-newsprint text-ink">
      {/* Banner: the photo is 1315px wide, so it is capped at 580px to stay sharp on high-density screens */}
      <div className="border-b-4 border-gold bg-royal text-cream">
        <div className="container-kk grid max-w-6xl items-center gap-7 py-7 sm:py-10 lg:grid-cols-[580px_1fr] lg:gap-12">
          <Image src="/images/promotions/reno-arch-kettle-king.webp" alt="The Reno Arch with its sign reading The Kettle King of Nevada" width={1315} height={1196} priority sizes="(min-width:640px) 580px, 92vw" className="mx-auto h-auto w-full max-w-[580px] rounded-2xl border-4 border-gold" />
          <div className="text-center lg:text-left">
            <p className="font-gazette text-3xl leading-tight font-black sm:text-5xl">Fundraisers for the Biggest Little City</p>
            <p className="mt-3 text-lg text-cream/90">Your group keeps 45% of every bag sold.</p>
            <a href="#start" className="btn-gold mt-6">Start your fundraiser</a>
          </div>
        </div>
      </div>
      <div className="container-kk max-w-6xl py-10 sm:py-14">
        {/* Masthead */}
        <header className="text-center">
          <div className="flex items-center justify-between font-oldstyle text-[11px] tracking-[0.2em] uppercase sm:text-xs">
            <span>Vol. I</span>
            <span>{business.location}</span>
            <span>Special Edition</span>
          </div>
          <Rule double />
          <p className="font-gazette text-4xl leading-none font-black tracking-tight uppercase sm:text-7xl lg:text-8xl">The Kettle King Gazette</p>
          <Rule double />
          <p className="font-oldstyle text-sm font-bold tracking-[0.35em] uppercase">Special Fundraising Edition</p>
        </header>

        <Reveal className="mt-8 text-center">
          <p className="font-gazette text-3xl font-black italic sm:text-5xl">EXTRA! EXTRA!</p>
          <p className="mt-2 font-oldstyle text-sm font-bold tracking-[0.3em] uppercase">Read all about it!</p>
          <h1 className="mt-4 font-gazette text-5xl leading-[0.9] font-black uppercase sm:text-7xl lg:text-[110px]">{fundraising.headline}</h1>
          <p className="mt-3 font-gazette text-2xl italic sm:text-3xl">{fundraising.subheading}</p>
        </Reveal>

        <Rule />

        <div className="grid gap-8 py-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="flex flex-col items-center justify-center border-[5px] border-ink bg-ink p-8 text-center text-newsprint">
            <p className="font-gazette text-[110px] leading-none font-black sm:text-[150px]">
              <AnimatedNumber value={45} />%
            </p>
            <p className="font-gazette text-3xl font-black uppercase sm:text-4xl">Flat Fundraiser Profit</p>
            <p className="mt-3 font-gazette text-xl italic">{fundraising.statement}</p>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="border-b-2 border-ink pb-1 font-gazette text-2xl font-black uppercase">Local Fundraising News</h2>
              <p className="mt-3 font-oldstyle text-[17px] leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-gazette first-letter:text-6xl first-letter:leading-[0.85] first-letter:font-black">
                Kettle King is a small family business helping local groups reach their fundraising goals with delicious gourmet kettle corn. Great snacks. Simple sales. Big rewards.
              </p>
              <p className="mt-3 font-oldstyle text-[17px] leading-relaxed">
                Supporters pick from crowd-favorite flavors like Classic Kettle, Caramel, Chile Lime, and Churro — and your organization earns a flat 45% of every bag sold.
              </p>
            </div>
            <div>
              <h2 className="border-b-2 border-ink pb-1 font-gazette text-2xl font-black uppercase">Perfect For</h2>
              <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 font-oldstyle text-[15px]">
                {fundraising.organizations.map((o) => (
                  <li key={o} className="flex items-center gap-1.5">
                    <span className="text-royal">♛</span> {o}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Rule double />

        {/* How it works */}
        <section className="py-6" aria-labelledby="how">
          <h2 id="how" className="text-center font-gazette text-4xl font-black uppercase">How It Works</h2>
          <div className="mt-6 grid gap-0 border-2 border-ink md:grid-cols-3">
            {fundraising.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="border-ink p-5 max-md:border-b-2 max-md:last:border-b-0 md:border-r-2 md:last:border-r-0">
                <p className="font-gazette text-5xl font-black text-royal">{i + 1}</p>
                <p className="mt-1 font-gazette text-xl font-black uppercase">{s.title}</p>
                <p className="mt-1 font-oldstyle">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="grid gap-8 pb-6 lg:grid-cols-[1fr_1fr]" aria-labelledby="why">
          <Reveal className="flex flex-col justify-center border-2 border-ink bg-[#fffaf0] p-6 sm:p-8">
            <h2 id="why" className="font-gazette text-3xl font-black uppercase">Why Choose Kettle King?</h2>
            <ul className="mt-5 space-y-3 font-oldstyle text-xl">
              {fundraising.reasons.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-royal" /> {r}
                </li>
              ))}
            </ul>
            <dl className="mt-7 grid grid-cols-2 border-2 border-ink text-center">
              {fundraising.bagPrices.map((b) => (
                <div key={b.size} className="border-ink p-5 last:border-l-2">
                  <dt className="font-oldstyle text-sm font-bold tracking-wider uppercase">{b.size}</dt>
                  <dd className="font-gazette text-6xl font-black text-royal">${b.price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 font-oldstyle text-lg">
              <strong>Payment details:</strong> {fundraising.payment}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col border-2 border-ink bg-ink p-6 text-newsprint sm:p-8">
            <Image src="/images/promotions/fundraiser-trailer.webp" alt="Red Kettle King trailer reading: We do fundraisers, 775-895-0896" width={1448} height={1600} sizes="(min-width:1024px) 500px, 90vw" className="mb-6 aspect-[16/9] w-full border-4 border-newsprint object-cover object-[50%_32%]" />

            <h2 className="font-gazette text-3xl font-black uppercase">Get the Fundraiser Packet</h2>
            <p className="mt-3 font-oldstyle text-lg">Everything your group needs to get going: how it works, the flavor sheet to show supporters, and the order form for your sellers.</p>
            <div className="mt-5 flex flex-col gap-3">
              <a href={fundraising.packet} download className="btn-royal w-full">
                <Download className="h-4 w-4" /> Download the full packet (PDF)
              </a>
              <a href={fundraising.orderForm} download className="btn w-full border-2 border-newsprint text-newsprint hover:bg-newsprint hover:text-ink">
                <Download className="h-4 w-4" /> Order form only (PDF)
              </a>
            </div>
          </Reveal>
        </section>

        <Rule double />

        {/* Past fundraisers */}
        <section className="grid items-center gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr]" aria-labelledby="past">
          <div>
            <h2 id="past" className="font-gazette text-4xl font-black uppercase sm:text-5xl">Groups We&apos;ve Popped For</h2>
            <div className="mt-6 divide-y-2 divide-ink border-y-2 border-ink">
              {fundraising.pastGroups.map((g) => (
                <div key={g.name} className="py-4">
                  <p className="font-oldstyle text-xs font-bold tracking-[0.2em] text-royal uppercase">{g.kind}</p>
                  <p className="font-gazette text-3xl font-black">{g.name}</p>
                  <p className="font-oldstyle text-lg">{g.text}</p>
                </div>
              ))}
            </div>
            <a href="#start" className="btn mt-6 bg-ink text-cream hover:bg-burgundy">Start your fundraiser</a>
          </div>
          <Reveal className="mx-auto w-full max-w-sm rotate-1 border-[6px] border-[#fffaf0] shadow-[10px_10px_0_#171310]">
            <Image src="/images/promotions/cougars-fundraiser.webp" alt="Cougars 9U Football fundraiser flyer with Kettle King: Popping with a Purpose" width={1212} height={1600} sizes="(min-width:1024px) 384px, 90vw" className="h-auto w-full" />
          </Reveal>
        </section>

        <Rule double />

        {/* Calculator */}
        <section id="calculator" className="scroll-mt-28 py-8" aria-labelledby="calc-h">
          <h2 id="calc-h" className="text-center font-gazette text-4xl font-black uppercase sm:text-5xl">The Fundraising Calculator</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center font-oldstyle text-lg italic">
            Plug in your numbers to estimate what your group could earn. Example: 50 participants × 10 bags × $12 half gallon bags = 500 bags, $6,000 in sales, $2,700 for your organization.
          </p>
          <div className="mt-8">
            <FundraisingCalculator />
          </div>
        </section>

        <Rule double />

        {/* Form */}
        <section id="start" className="scroll-mt-28 grid gap-10 py-8 lg:grid-cols-[1fr_0.75fr]" aria-labelledby="start-h">
          <div className="border-[3px] border-ink bg-[#fffaf0] p-6 shadow-[8px_8px_0_#171310] sm:p-8">
            <h2 id="start-h" className="font-gazette text-4xl font-black uppercase">Book Your Next Fundraiser!</h2>
            <p className="mt-1 mb-6 font-oldstyle text-lg">Tell us about your group and Kettle King will reach out to plan the details.</p>
            <FundraiserForm />
          </div>
          <div className="space-y-6">
            <div className="rotate-1 border-[6px] border-[#fffaf0] shadow-[10px_10px_0_#171310]">
              <Image src="/images/promotions/kettle-king-gazette.webp" alt="Original Kettle King Gazette fundraising flyer" width={1000} height={1297} sizes="(min-width:1024px) 380px, 90vw" className="h-auto w-full" />
            </div>
            <div className="border-2 border-ink p-5 text-center">
              <p className="font-gazette text-2xl font-black uppercase">Call or Text</p>
              <a href={links.tel} className="mt-1 flex items-center justify-center gap-2 font-gazette text-3xl font-black hover:text-royal">
                <Phone className="h-6 w-6" /> {business.phoneDisplay}
              </a>
              <a href={links.mailto} className="mt-1 block font-oldstyle break-all underline">
                {business.email}
              </a>
            </div>
            <Link href="/#flavors" className="btn w-full border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-newsprint">
              See the flavors your supporters will love
            </Link>
          </div>
        </section>

        <Rule />
        <p className="py-2 text-center font-gazette text-xl italic">Great snacks. Simple sales. Big rewards.</p>
      </div>
    </div>
  );
}
