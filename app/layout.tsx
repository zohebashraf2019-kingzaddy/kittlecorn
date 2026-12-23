import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/kaushan-script/400.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/900.css";
import "@fontsource/playfair-display/700-italic.css";
import "@fontsource/old-standard-tt/400.css";
import "@fontsource/old-standard-tt/700.css";
import "@fontsource/old-standard-tt/400-italic.css";
import "./globals.css";
import { BagProvider } from "@/components/BagProvider";
import { Navigation } from "@/components/Navigation";
import { MobileNav } from "@/components/MobileNav";
import { ShoppingBag } from "@/components/ShoppingBag";
import { Footer } from "@/components/Footer";
import { Toasts } from "@/components/Toasts";
import { PopBurst } from "@/components/PopBurst";
import { HashScroll } from "@/components/HashScroll";
import { StructuredData } from "@/components/StructuredData";
import { checkoutMode } from "@/lib/server/checkout";
import { business } from "@/data/business";
import { siteUrl } from "@/lib/site";

const title = "Kettle King of Nevada | Gourmet Kettle Corn in Reno & Sparks";
const description =
  "Discover hand-popped gourmet kettle corn in Sparks and Reno, Nevada. Explore 11 gourmet flavors, send an order request, and start a local fundraiser.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: title, template: "%s | Kettle King of Nevada" },
  description,
  applicationName: business.name,
  keywords: [
    "Gourmet popcorn Reno NV",
    "Kettle corn Sparks NV",
    "Kettle corn Reno",
    "Gourmet popcorn Nevada",
    "Popcorn fundraising Reno",
    "Northern Nevada kettle corn",
    "Popcorn wedding favors Reno",
    "Local popcorn business Sparks",
    "Popcorn bulk orders Nevada",
    "Kettle corn farmers market Reno",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: business.name,
    title,
    description,
    url: "/",
    locale: "en_US",
    images: [{ url: "/images/kettle-king-social.jpg", width: 1200, height: 630, alt: "Kettle King gourmet kettle corn bags beneath a golden crown" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/kettle-king-social.jpg"],
  },
  robots: { index: true, follow: true },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#C81016",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        <StructuredData />
        <BagProvider>
          <Navigation />
          <main id="main" className="pb-20 lg:pb-0">
            {children}
          </main>
          <Footer />
          <MobileNav />
          <ShoppingBag online={checkoutMode() !== "request"} />
          <Toasts />
          <PopBurst />
          <HashScroll />
        </BagProvider>
      </body>
    </html>
  );
}
