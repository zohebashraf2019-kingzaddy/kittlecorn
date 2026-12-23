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

/** How many show before "Click here to see more". The first ones in the list are the ones shown. */
export const GALLERY_PREVIEW_COUNT = 7;

export const galleryItems: GalleryItem[] = [
  { id: "reno-arch-booth", type: "image", src: "/images/gallery/reno-arch-booth.webp", alt: "Kettle King booth beneath the Reno Arch", caption: "Popping up under the Reno Arch", width: 1600, height: 1104 },
  { id: "cheer-squad-mascots", type: "image", src: "/images/gallery/cheer-squad-mascots.webp", alt: "Cheerleaders and two wolf mascots at the Kettle King booth", caption: "Game-day energy at the booth", width: 1480, height: 944 },
  { id: "bag-lineup-table", type: "image", src: "/images/gallery/bag-lineup-table.webp", alt: "Table lined with Kettle King bags in every color", caption: "The full lineup, ready to go", width: 1600, height: 1186 },
  { id: "fruity-bag", type: "image", src: "/images/gallery/fruity-bag.webp", alt: "Gold Fruity bag resting on red, blue, green and purple popcorn", caption: "Fruity, fresh from the tray", width: 1600, height: 1429 },
  { id: "kettle-king-chain", type: "image", src: "/images/gallery/kettle-king-chain.webp", alt: "Man in a red Kettle King hoodie wearing a gold chain with the Kettle King logo", caption: "Wear the crown", width: 719, height: 1332 },
  { id: "striped-tent-samples", type: "image", src: "/images/gallery/striped-tent-samples.webp", alt: "Red and white striped Kettle King tent beside a red trailer with free samples", caption: "Free samples at the striped tent", width: 1588, height: 1600 },
  { id: "holiday-table", type: "image", src: "/images/gallery/holiday-table.webp", alt: "Holiday table stacked with Kettle King bags", caption: "Holiday market ready", width: 1600, height: 1312 },
  { id: "fruity-colors-tray", type: "image", src: "/images/gallery/fruity-colors-tray.webp", alt: "Rows of purple, blue, red and green popcorn in a cooling tray", caption: "Four colors, one Fruity batch", width: 946, height: 1475 },
  { id: "mascot-with-bag", type: "image", src: "/images/gallery/mascot-with-bag.webp", alt: "Wolf mascot holding a bag of Kettle King popcorn", caption: "Even the wolf wants a bag", width: 821, height: 1600 },
  { id: "crown-booth", type: "image", src: "/images/gallery/crown-booth.webp", alt: "Kettle King booth with a golden crown on the table", caption: "A wall of flavor", width: 1600, height: 1453 },
  { id: "school-lineup", type: "image", src: "/images/gallery/school-lineup.webp", alt: "Kettle King bags lined up under a bright pink tent", caption: "Pretty in pink", width: 1522, height: 1600 },
  { id: "virginia-street-holiday", type: "image", src: "/images/gallery/virginia-street-holiday.webp", alt: "Kettle King holiday booth in downtown Reno", caption: "Holiday market in downtown Reno", width: 1600, height: 1026 },
  { id: "cheer-squad", type: "image", src: "/images/gallery/cheer-squad.webp", alt: "Four cheerleaders with pom-poms in front of Kettle King bags", caption: "Cheering for kettle corn", width: 1376, height: 944 },
  { id: "green-batch", type: "image", src: "/images/gallery/green-batch.webp", alt: "Two scoops of bright green popcorn", caption: "A bright green batch", width: 1412, height: 1600 },
  { id: "striped-tent", type: "image", src: "/images/gallery/striped-tent.webp", alt: "Kettle King table beneath a red and white striped tent", caption: "Blue skies and kettle corn", width: 922, height: 1600 },
  { id: "holiday-visitor", type: "image", src: "/images/gallery/holiday-visitor.webp", alt: "Smiling woman with a costumed holiday character at the Kettle King booth", caption: "A holiday visitor", width: 1190, height: 1546 },
  { id: "downtown-holiday-booth", type: "image", src: "/images/gallery/downtown-holiday-booth.webp", alt: "Kettle King booth decorated with tinsel and giant holiday bulbs", caption: "Decked out for the season", width: 1600, height: 1398 },
  { id: "fruity-close-up", type: "image", src: "/images/gallery/fruity-close-up.webp", alt: "Close-up of red, blue and green popcorn", caption: "Every color of Fruity", width: 946, height: 1434 },
  { id: "indoor-holiday-market", type: "image", src: "/images/gallery/indoor-holiday-market.webp", alt: "Kettle King table at an indoor holiday market", caption: "Indoor market day", width: 1391, height: 1185 },
  { id: "school-event-booth", type: "image", src: "/images/gallery/school-event-booth.webp", alt: "Kettle King tent with racks of flavored kettle corn", caption: "Racked and ready", width: 1500, height: 1600 },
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
