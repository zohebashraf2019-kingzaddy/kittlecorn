import { Hero, Marquee } from "@/components/Hero";
import { FlavorMenu } from "@/components/FlavorMenu";
import { VideoShowcase } from "@/components/VideoShowcase";
import { FundraiserTeaser } from "@/components/FundraiserTeaser";
import { EventCalendar } from "@/components/EventCalendar";
import { AboutSection } from "@/components/AboutSection";
import { Gallery } from "@/components/Gallery";
import { checkoutMode } from "@/lib/server/checkout";
import { FAQ } from "@/components/FAQ";
import { ContactSection } from "@/components/ContactSection";

// Re-render hourly so events stay current (the client also re-checks live).
export const revalidate = 3600;

export default function HomePage() {
  const now = Date.now();
  return (
    <>
      <Hero />
      <Marquee />
      <FlavorMenu />
      <VideoShowcase />
      <FundraiserTeaser />
      <EventCalendar initialNow={now} />
      <AboutSection />
      <Gallery />
      <FAQ online={checkoutMode() !== "request"} />
      <ContactSection />
    </>
  );
}
