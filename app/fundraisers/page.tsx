import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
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
                Supporters pick from crowd-favorite flavors like Classic Kettle, Caramel, Chile Lime, and Strawberry Cheesecake — and your organization earns a flat 45% of every bag sold.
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
          <div className="mt-6 grid gap-0 border-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
            {fundraising.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="border-ink p-5 sm:border-r-2 sm:last:border-r-0 lg:[&:nth-child(2)]:border-r-2">
                <p className="font-gazette text-5xl font-black text-royal">{i + 1}</p>
                <p className="mt-1 font-gazette text-xl font-black uppercase">{s.title}</p>
                <p className="mt-1 font-oldstyle">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <Rule double />

        {/* Calculator */}
        <section id="calculator" className="scroll-mt-28 py-8" aria-labelledby="calc-h">
          <h2 id="calc-h" className="text-center font-gazette text-4xl font-black uppercase sm:text-5xl">The Fundraising Calculator</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center font-oldstyle text-lg italic">
            Plug in your numbers to estimate what your group could earn. Example: 50 participants × 10 bags × $10 illustrative price = 500 bags, $5,000 in sales, $2,250 for your organization.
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
