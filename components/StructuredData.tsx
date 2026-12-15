import { business } from "@/data/business";
import { menuFlavors } from "@/data/flavors";
import { christmasSpecial, isPromotionActive } from "@/data/promotions";
import { siteUrl } from "@/lib/site";

/** LocalBusiness + Product structured data using only confirmed details. */
export function StructuredData() {
  const url = siteUrl();
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": `${url}/#business`,
    name: business.name,
    description: business.description,
    url,
    image: `${url}/images/og-image.jpg`,
    logo: `${url}/images/logo/kettle-king-logo-round.png`,
    telephone: business.phoneE164,
    email: business.email,
    servesCuisine: "Gourmet kettle corn",
    address: { "@type": "PostalAddress", addressLocality: business.city, addressRegion: business.state, addressCountry: "US" },
    areaServed: business.serviceArea.map((c) => ({ "@type": "City", name: `${c}, NV` })),
    sameAs: [business.instagramUrl],
    slogan: business.tagline,
  };

  const products = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Kettle King Flavors",
    itemListElement: [
      ...menuFlavors.map((f, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: `${f.name} Kettle Corn`,
          description: f.description,
          category: "Kettle Corn",
          brand: { "@type": "Brand", name: business.name },
          ...(f.price != null
            ? { offers: { "@type": "Offer", price: f.price, priceCurrency: "USD" } }
            : {}),
        },
      })),
      ...(isPromotionActive(christmasSpecial)
        ? [
            {
              "@type": "ListItem",
              position: menuFlavors.length + 1,
              item: {
                "@type": "Product",
                name: "Christmas Gift Box — 3 Bags",
                description: "Choose any three flavors. Includes a festive holiday gift box.",
                brand: { "@type": "Brand", name: business.name },
                offers: { "@type": "Offer", price: christmasSpecial.price, priceCurrency: "USD", priceValidUntil: christmasSpecial.endsAt.slice(0, 10) },
              },
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(products) }} />
    </>
  );
}
