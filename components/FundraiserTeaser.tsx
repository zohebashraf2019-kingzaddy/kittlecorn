import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fundraising } from "@/data/fundraisers";
import { Reveal } from "./ui";

export function FundraiserTeaser() {
  return (
    <section id="fundraisers" className="paper-grain relative overflow-clip bg-newsprint py-20 sm:py-28">
      <div className="container-kk grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="font-oldstyle text-sm font-bold tracking-[0.3em] uppercase">The Kettle King Gazette · Special Fundraising Edition</p>
          <h2 className="mt-3 font-gazette text-5xl leading-[0.95] font-black uppercase sm:text-7xl">Popping with a Purpose</h2>
          <p className="mt-3 font-gazette text-2xl italic">{fundraising.subheading}</p>
          <div className="mt-6 inline-flex items-center gap-4 border-4 border-double border-ink bg-[#fffaf0] px-6 py-4">
            <span className="font-gazette text-6xl font-black text-royal">45%</span>
            <span className="font-gazette text-xl leading-tight font-bold uppercase">
              Flat
              <br />
              Fundraiser Profit
            </span>
          </div>
          <p className="mt-4 max-w-lg text-lg">{fundraising.statement} Schools, teams, churches, clubs, and nonprofits across Northern Nevada.</p>
          <p className="mt-3 max-w-lg font-gazette text-lg italic">We&apos;ve popped for {fundraising.pastGroups.map((g) => g.name).join(", ").replace(/, ([^,]*)$/, ", and $1")}.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/fundraisers" className="btn bg-ink text-cream hover:bg-burgundy" data-pop>
              Explore the Fundraising Program <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/fundraisers#calculator" className="btn-outline">
              Try the Calculator
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative mx-auto w-full max-w-md">
          <div className="rotate-2 border-[6px] border-[#fffaf0] shadow-[12px_12px_0_#171310]">
            <Image src="/images/promotions/kettle-king-gazette.webp" alt="The Kettle King Gazette fundraising flyer: Popping with a Purpose — 45% flat fundraiser profit" width={1000} height={1297} sizes="(min-width:1024px) 440px, 90vw" className="h-auto w-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
