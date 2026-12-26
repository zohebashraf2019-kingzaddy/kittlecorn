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
  { id: "full-flavor-wall", type: "image", src: "/images/gallery/full-flavor-wall.webp", alt: "Kettle King booth with a full wall of flavored kettle corn under a Kettle Corn banner", caption: "Every flavor on the wall", width: 1345, height: 932 },
  { id: "jeweled-crown", type: "image", src: "/images/gallery/jeweled-crown.webp", alt: "Golden jeweled crown and Kettle King sign hanging among bags of Fruity and Churro", caption: "The crown jewels", width: 946, height: 1160 },
  { id: "bike-basket-tent", type: "image", src: "/images/gallery/bike-basket-tent.webp", alt: "Blue bike with Chile Lime, Churro and Caramel bags in its basket under the striped tent", caption: "Basket full of flavor", width: 946, height: 1180 },
  { id: "wolfie-churro-bag", type: "image", src: "/images/gallery/wolfie-churro-bag.webp", alt: "Wolfie holding a bag of Churro kettle corn at the Kettle King booth", caption: "Wolfie goes for Churro", width: 946, height: 1040 },
  { id: "park-tent", type: "image", src: "/images/gallery/park-tent.webp", alt: "Red and white striped Kettle King tent set up on the grass beneath a shady tree", caption: "A sunny day in the park", width: 906, height: 830 },
  { id: "fruity-tray", type: "image", src: "/images/gallery/fruity-tray.webp", alt: "Tray full of red, blue, green and purple popcorn", caption: "A whole tray of Fruity", width: 946, height: 1210 },
  { id: "cheer-squad-mascots", type: "image", src: "/images/gallery/cheer-squad-mascots.webp", alt: "Wolfie and the cheer squad at the Kettle King booth", caption: "Wolfie and the Pack at our booth", width: 1480, height: 944 },
  { id: "bag-lineup-table", type: "image", src: "/images/gallery/bag-lineup-table.webp", alt: "Table lined with Kettle King bags in every color", caption: "The full lineup, ready to go", width: 1600, height: 1186 },
  { id: "fruity-bag", type: "image", src: "/images/gallery/fruity-bag.webp", alt: "Gold Fruity bag resting on red, blue, green and purple popcorn", caption: "Fruity, fresh from the tray", width: 1600, height: 1429 },
  { id: "kettle-king-chain", type: "image", src: "/images/gallery/kettle-king-chain.webp", alt: "Man in a red Kettle King hoodie wearing a gold chain with the Kettle King logo", caption: "Wear the crown", width: 719, height: 1332 },
  { id: "striped-tent-samples", type: "image", src: "/images/gallery/striped-tent-samples.webp", alt: "Red and white striped Kettle King tent beside a red trailer with free samples", caption: "Free samples at the striped tent", width: 1588, height: 1600 },
  { id: "bike-basket-trio", type: "image", src: "/images/gallery/bike-basket-trio.webp", alt: "Chile Lime, Churro and Caramel bags in a wicker bike basket", caption: "Chile Lime, Churro and Caramel to go", width: 916, height: 1260 },
  { id: "armful-of-bags", type: "image", src: "/images/gallery/armful-of-bags.webp", alt: "Man holding an armful of Kettle King bags", caption: "One of each, please", width: 886, height: 960 },
  { id: "crown-tower", type: "image", src: "/images/gallery/crown-tower.webp", alt: "Tower of kettle corn bags topped with a golden crown at an indoor expo", caption: "A tower fit for a king", width: 860, height: 770 },
  { id: "kettle-king-hoodies", type: "image", src: "/images/gallery/kettle-king-hoodies.webp", alt: "Two kids seen from behind in black and red Kettle King hoodies", caption: "Repping the crown", width: 740, height: 1040 },
  { id: "red-blue-gold-tray", type: "image", src: "/images/gallery/red-blue-gold-tray.webp", alt: "Rows of blue, red and golden popcorn with a scoop in a steel tray", caption: "Fresh color, ready to scoop", width: 946, height: 1220 },
  { id: "flavor-rack", type: "image", src: "/images/gallery/flavor-rack.webp", alt: "Tall rack of Chile Lime, Classic Kettle, Cheddar, White Cheddar and Churro bags", caption: "Stacked top to bottom", width: 648, height: 1330 },
  { id: "expo-booth", type: "image", src: "/images/gallery/expo-booth.webp", alt: "Kettle King expo booth with a red banner and walls of kettle corn", caption: "Expo ready", width: 706, height: 758 },
  { id: "bike-market-day", type: "image", src: "/images/gallery/bike-market-day.webp", alt: "Blue bike with kettle corn in its basket beside the Kettle King table", caption: "Market day cruiser", width: 946, height: 1190 },
  { id: "holiday-table", type: "image", src: "/images/gallery/holiday-table.webp", alt: "Holiday table stacked with Kettle King bags", caption: "Holiday market ready", width: 1600, height: 1312 },
  { id: "fruity-colors-tray", type: "image", src: "/images/gallery/fruity-colors-tray.webp", alt: "Rows of purple, blue, red and green popcorn in a cooling tray", caption: "Four colors, one Fruity batch", width: 946, height: 1475 },
  { id: "mascot-with-bag", type: "image", src: "/images/gallery/mascot-with-bag.webp", alt: "Wolfie holding a bag of Kettle King popcorn", caption: "Even Wolfie wants a bag", width: 821, height: 1600 },
  { id: "crown-booth", type: "image", src: "/images/gallery/crown-booth.webp", alt: "Kettle King booth with a golden crown on the table", caption: "A wall of flavor", width: 1600, height: 1453 },
  { id: "school-lineup", type: "image", src: "/images/gallery/school-lineup.webp", alt: "Kettle King bags lined up under a bright pink tent", caption: "Pretty in pink", width: 1522, height: 1600 },
  { id: "virginia-street-holiday", type: "image", src: "/images/gallery/virginia-street-holiday.webp", alt: "Kettle King holiday booth in downtown Reno", caption: "Holiday market in downtown Reno", width: 1600, height: 1026 },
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
