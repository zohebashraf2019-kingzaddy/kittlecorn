import { Hero, Marquee } from "@/components/Hero";
import { FlavorMenu } from "@/components/FlavorMenu";
import { FlavorBuilder } from "@/components/FlavorBuilder";
import { FlavorQuiz } from "@/components/FlavorQuiz";
import { VideoShowcase } from "@/components/VideoShowcase";
import { GiftBoxBuilder } from "@/components/GiftBoxBuilder";
import { FundraiserTeaser } from "@/components/FundraiserTeaser";
import { EventCalendar } from "@/components/EventCalendar";
import { StorySection } from "@/components/StorySection";
import { Gallery } from "@/components/Gallery";
import { FAQ } from "@/components/FAQ";
import { ContactSection } from "@/components/ContactSection";

// Re-render hourly so promotions and events stay current (the client also re-checks live).
export const revalidate = 3600;

export default function HomePage() {
  const now = Date.now();
  return (
    <>
      <Hero />
      <Marquee />
      <FlavorMenu />
      <FlavorBuilder />
      <FlavorQuiz />
      <VideoShowcase />
      <GiftBoxBuilder />
      <FundraiserTeaser />
      <EventCalendar initialNow={now} />
      <StorySection />
      <Gallery />
      <FAQ />
      <ContactSection />
    </>
  );
}
