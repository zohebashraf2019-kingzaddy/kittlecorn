/**
 * FLAVOR CATALOG — the official Kettle King of Nevada menu, in menu order.
 * ------------------------------------------------------------------
 * Every flavor on the site comes from this one file. To add a flavor, copy an
 * entry and add two pictures to /public/images/flavors:
 *   {id}-bag.webp  → the bag picture on the card
 *   {id}.webp      → the popcorn close-up in the details window
 *
 *  - `available` → set to false to hide a flavor everywhere.
 *  - `price`     → every bag uses `bagPricing.price`. Set a number for a special
 *                  price, or `null` to show "Price confirmed upon request".
 *  - `heat`      → 0 none · 1 mild · 2 medium · 3 hot (a guide, not a promise)
 */

export type FlavorFilter = "sweet" | "savory" | "spicy" | "fruity";

export interface Flavor {
  id: string;
  name: string;
  description: string;
  /** Category label shown on cards. */
  category: string;
  filters: FlavorFilter[];
  colorName: string;
  /** Accent color for chips and card backgrounds. */
  swatch: string;
  heat: 0 | 1 | 2 | 3;
  available: boolean;
  price: number | null;
}

/** Confirmed by the owner. Change prices here and the whole site updates. */
export const bagPricing = {
  size: "½ gallon bag",
  price: 12,
  /** In-person offer at pop-up events only, never applied to online requests. */
  eventDeal: { qty: 2, price: 20 },
} as const;

export const filterLabels: { id: "all" | FlavorFilter; label: string }[] = [
  { id: "all", label: "All Flavors" },
  { id: "sweet", label: "Sweet" },
  { id: "savory", label: "Savory" },
  { id: "spicy", label: "Spicy" },
  { id: "fruity", label: "Fruity" },
];

/** How many flavors show before "Click here to view more". */
export const FLAVORS_PREVIEW_COUNT = 4;

export const flavors: Flavor[] = [
  {
    id: "classic-kettle",
    name: "Classic Kettle",
    description: "The timeless combination of sweet and salty goodness with a satisfying golden crunch.",
    category: "Sweet & Salty",
    filters: ["sweet"],
    colorName: "Golden Yellow",
    swatch: "#F2C94C",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "caramel",
    name: "Caramel",
    description: "Rich, buttery caramel sweetness with a deliciously crisp finish.",
    category: "Sweet",
    filters: ["sweet"],
    colorName: "Caramel Brown",
    swatch: "#A85C24",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "fruity",
    name: "Fruity",
    description: "A colorful explosion of fruity sweetness in every handful.",
    category: "Fruity",
    filters: ["fruity", "sweet"],
    colorName: "Red, Blue, Green & Purple",
    swatch: "#E85D9B",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "chicago-mix",
    name: "Chicago (Cheddar & Caramel)",
    description: "The perfect combination of rich caramel and savory cheddar.",
    category: "Sweet & Savory",
    filters: ["sweet", "savory"],
    colorName: "Cheddar & Caramel",
    swatch: "#E07A1F",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "dill-pickle",
    name: "Dill Pickle",
    description: "Tangy, bold, and packed with pickle flavor.",
    category: "Savory",
    filters: ["savory"],
    colorName: "Pickle Green",
    swatch: "#7FAF3A",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "chile-lime",
    name: "Chile Lime (Takis)",
    description: "A bold Takis-style combination of fiery chile and tangy lime.",
    category: "Spicy",
    filters: ["spicy"],
    colorName: "Vibrant Red",
    swatch: "#D9322A",
    heat: 2,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "churro",
    name: "Churro",
    description: "A cinnamon-sugar crunch that tastes like your favorite fairground dessert.",
    category: "Sweet",
    filters: ["sweet"],
    colorName: "Cinnamon Brown",
    swatch: "#9C5A2B",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "white-cheddar",
    name: "White Cheddar",
    description: "Smooth, savory white cheddar flavor with a satisfying crunch.",
    category: "Savory",
    filters: ["savory"],
    colorName: "Ivory White",
    swatch: "#D9CFA8",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "jalapeno-cheddar",
    name: "Jalapeño Cheddar",
    description: "A delicious combination of cheesy goodness and jalapeño heat.",
    category: "Spicy",
    filters: ["spicy", "savory"],
    colorName: "Golden Yellow",
    swatch: "#5E9A2C",
    heat: 1,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "cheddar",
    name: "Cheddar",
    description: "Bold, cheesy, savory flavor made for serious snack lovers.",
    category: "Savory",
    filters: ["savory"],
    colorName: "Cheddar Orange",
    swatch: "#F28A16",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
  {
    id: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    description: "A dessert-inspired combination of sweet strawberry and creamy cheesecake flavor.",
    category: "Sweet",
    filters: ["sweet", "fruity"],
    colorName: "Strawberry Pink",
    swatch: "#EC6F98",
    heat: 0,
    available: true,
    price: bagPricing.price,
  },
];

export const menuFlavors = flavors.filter((f) => f.available);

export const bagPhoto = (id: string) => `/images/flavors/${id}-bag.webp`;
export const popcornPhoto = (id: string) => `/images/flavors/${id}.webp`;

const byId = new Map(flavors.map((f) => [f.id, f]));
export function getFlavor(id: string): Flavor | undefined {
  return byId.get(id);
}
