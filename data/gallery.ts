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
  { id: "commercial", type: "video", src: "/videos/kettle-king-popping.mp4", poster: "/images/video/commercial-finale.webp", alt: "Kettle King popcorn commercial", caption: "The Kettle King commercial", width: 1600, height: 900 },
  { id: "classic", type: "image", src: "/images/flavors/classic-kettle.webp", alt: "Close-up of Classic Kettle popcorn", caption: "Classic Kettle", width: 700, height: 700 },
  { id: "lineup", type: "image", src: "/images/products/hero-lineup-mobile.webp", alt: "Chile Lime, Classic Kettle and Fruity bags beneath a golden crown", caption: "The royal lineup", width: 1200, height: 1000 },
  { id: "fruity", type: "image", src: "/images/flavors/fruity.webp", alt: "Close-up of red, blue, green and purple Fruity popcorn", caption: "Fruity", width: 700, height: 700 },
  { id: "churro-chicago", type: "image", src: "/images/products/churro-chicago.webp", alt: "Churro and Chicago bags of kettle corn", caption: "Churro and Chicago", width: 1000, height: 1250 },
  { id: "chile-lime", type: "image", src: "/images/flavors/chile-lime.webp", alt: "Close-up of red Chile Lime popcorn", caption: "Chile Lime (Takis)", width: 700, height: 700 },
  { id: "caramel-pour", type: "image", src: "/images/video/commercial-caramel-pour.webp", alt: "Caramel pouring over freshly popped popcorn", caption: "Caramel, poured with care", width: 1600, height: 900 },
  { id: "menu", type: "image", src: "/images/promotions/kettle-king-flavors.webp", alt: "Official Kettle King flavor menu listing eleven flavors", caption: "The official flavor menu", width: 1103, height: 1426 },
  { id: "caramel", type: "image", src: "/images/flavors/caramel.webp", alt: "Close-up of Caramel popcorn", caption: "Caramel", width: 700, height: 700 },
  { id: "savory", type: "image", src: "/images/products/savory-lineup.webp", alt: "Cheddar, White Cheddar, Dill Pickle and Jalapeño Cheddar bags", caption: "The savory side", width: 1600, height: 1000 },
  { id: "chicago", type: "image", src: "/images/flavors/chicago-mix.webp", alt: "Close-up of Chicago popcorn, cheddar and caramel", caption: "Chicago (Cheddar & Caramel)", width: 700, height: 700 },
  { id: "popping", type: "image", src: "/images/video/commercial-popping.webp", alt: "Corn kernels popping in a hot kettle", caption: "Where every batch begins", width: 1600, height: 900 },
  { id: "strawberry", type: "image", src: "/images/flavors/strawberry-cheesecake.webp", alt: "Close-up of pink Strawberry Cheesecake popcorn", caption: "Strawberry Cheesecake", width: 700, height: 700 },
  { id: "character", type: "image", src: "/images/gallery/kettle-king-character.webp", alt: "Illustrated Kettle King in a crown at the Fallon Cantaloupe Fest & Fair", caption: "The King at the Fallon Cantaloupe Fest & Fair", width: 900, height: 1203 },
  { id: "dill", type: "image", src: "/images/flavors/dill-pickle.webp", alt: "Close-up of Dill Pickle popcorn", caption: "Dill Pickle", width: 700, height: 700 },
  { id: "prep", type: "image", src: "/images/gallery/popcorn-preparation.webp", alt: "Fresh batches of colorful popcorn cooling in a stainless steel tray", caption: "Fundraiser batches fresh out of the kettle", width: 900, height: 1220 },
];
