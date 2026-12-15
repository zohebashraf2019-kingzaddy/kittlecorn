/**
 * GALLERY — "Life Behind the Pop"
 * Add photos to /public/images/gallery (or any /public/images folder) and list them here.
 */
export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const galleryItems: GalleryItem[] = [
  { id: "commercial", type: "video", src: "/videos/kettle-king-commercial.mp4", poster: "/images/products/hero-royal-lineup.webp", alt: "Kettle King popcorn commercial", caption: "The Kettle King commercial", width: 1280, height: 720 },
  { id: "prep", type: "image", src: "/images/gallery/popcorn-preparation.webp", alt: "Fresh batches of blue, purple, red and green popcorn cooling in a stainless steel tray", caption: "Fundraiser batches fresh out of the kettle", width: 900, height: 1220 },
  { id: "chile-lime", type: "image", src: "/images/products/chile-lime-bag.webp", alt: "A gold bag of Chile Lime kettle corn with the red Kettle King label", caption: "Chile Lime — the Takis-style favorite", width: 900, height: 1231 },
  { id: "lineup", type: "image", src: "/images/products/hero-royal-lineup.webp", alt: "Caramel, classic, Chile Lime and Fruity bags beneath a golden crown", caption: "The royal lineup", width: 1280, height: 720 },
  { id: "christmas", type: "image", src: "/images/promotions/christmas-special.webp", alt: "Christmas Special gift box with three bags of kettle corn", caption: "Holiday gift boxes — 3 bags for $25", width: 1000, height: 1234 },
  { id: "explosion", type: "image", src: "/images/products/flavor-explosion.webp", alt: "Caramel, cheddar, strawberry and berry popcorn floating in mid-air", caption: "Every color of the crown", width: 1200, height: 675 },
  { id: "gazette", type: "image", src: "/images/promotions/kettle-king-gazette.webp", alt: "The Kettle King Gazette fundraising flyer — 45% flat fundraiser profit", caption: "Popping with a purpose — fundraisers", width: 1000, height: 1297 },
  { id: "caramel", type: "image", src: "/images/products/caramel-pour.webp", alt: "Golden caramel pouring over freshly popped popcorn", caption: "Caramel, poured with care", width: 1200, height: 675 },
  { id: "character", type: "image", src: "/images/gallery/kettle-king-character.webp", alt: "Illustrated Kettle King in a crown at the Fallon Cantaloupe Fest & Fair", caption: "The King at the Fallon Cantaloupe Fest & Fair", width: 900, height: 1203 },
  { id: "pinecrest", type: "image", src: "/images/events/pinecrest-holiday-craft-fair-2026.webp", alt: "Pinecrest Academy Holiday Craft Fair flyer featuring Kettle King", caption: "Pinecrest Academy Holiday Craft Fair", width: 900, height: 1182 },
  { id: "kernels", type: "image", src: "/images/products/kettle-kernels.webp", alt: "Golden corn kernels in a stainless steel kettle", caption: "Where every batch begins", width: 1200, height: 675 },
  { id: "menu", type: "image", src: "/images/promotions/official-flavor-menu.webp", alt: "Official Kettle King flavor menu listing eleven flavors", caption: "The official flavor menu", width: 900, height: 1193 },
  { id: "museum", type: "image", src: "/images/events/nevada-state-museum-artisan-fair-2026.webp", alt: "Nevada State Museum holiday artisan fair announcement", caption: "Nevada State Museum Holiday Artisan Fair", width: 900, height: 1070 },
  { id: "bags", type: "image", src: "/images/products/bag-lineup.webp", alt: "Four gold resealable Kettle King bags on a cream backdrop", caption: "Gold bags, red crowns", width: 1200, height: 675 },
];
