import { business } from "@/data/business";
import { bagPhoto, menuFlavors } from "@/data/flavors";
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
    image: `${url}/images/kettle-king-social.jpg`,
    logo: `${url}/images/logo/kettle-king-badge.png`,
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
          image: `${url}${bagPhoto(f.id)}`,
          category: "Kettle Corn",
          brand: { "@type": "Brand", name: business.name },
          ...(f.price != null
            ? { offers: { "@type": "Offer", price: f.price, priceCurrency: "USD" } }
            : {}),
        },
      })),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(products) }} />
    </>
  );
}
