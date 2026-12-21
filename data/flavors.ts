/**
 * FLAVOR CATALOG
 * ------------------------------------------------------------------
 * Every flavor on the site comes from this one file.
 *
 *  - `collection: "menu"`         → the official Kettle King menu ("Meet the Royal Lineup")
 *  - `collection: "test-kitchen"` → demo concepts ("The King's Test Kitchen"). These are
 *                                   NOT presented as available until the owner confirms them.
 *  - `available`                  → set to false to hide a flavor everywhere.
 *  - `price`                      → leave `null` until the owner confirms a price. The site
 *                                   then shows "Price confirmed upon request".
 *  - `heat`                       → 0 none · 1 mild · 2 medium · 3 hot (a guide, not a promise)
 *  - `visual`                     → colors used to illustrate the popcorn (no photos needed)
 */

export type FlavorFilter =
  | "sweet"
  | "savory"
  | "spicy"
  | "fruity"
  | "specialty"
  | "seasonal";

export type KernelTexture = "plain" | "drizzle" | "speckle" | "dust" | "swirl" | "multi";

export interface FlavorVisual {
  /** Kernel base colors. Several values = varied kernels in the mix. */
  kernels: string[];
  /** Accent used for drizzle / speckles / dust. */
  accent: string;
  texture: KernelTexture;
  /** UI swatch color (chips, sliders, labels). */
  swatch: string;
  /** Readable text color on top of the swatch. */
  ink: string;
}

export interface Flavor {
  id: string;
  name: string;
  description: string;
  /** Category label shown on cards. */
  category: string;
  filters: FlavorFilter[];
  colorName: string;
  heat: 0 | 1 | 2 | 3;
  collection: "menu" | "test-kitchen";
  available: boolean;
  price: number | null;
  /** Real product photo in /public, e.g. "/images/flavors/churro.webp". Falls back to the illustrated bag. */
  photo?: string;
  visual: FlavorVisual;
}

export const filterLabels: { id: "all" | FlavorFilter; label: string }[] = [
  { id: "all", label: "All Flavors" },
  { id: "sweet", label: "Sweet" },
  { id: "savory", label: "Savory" },
  { id: "spicy", label: "Spicy" },
  { id: "fruity", label: "Fruity" },
  { id: "specialty", label: "Specialty" },
  { id: "seasonal", label: "Seasonal" },
];

export const heatLabels = ["No Heat", "Mild", "Medium", "Hot"] as const;

export const flavors: Flavor[] = [
  // ───────────────────────── OFFICIAL MENU ─────────────────────────
  {
    id: "classic-kettle",
    name: "Classic Kettle",
    description:
      "The timeless combination of sweet and salty goodness with a satisfying golden crunch.",
    category: "Sweet & Salty",
    filters: ["sweet"],
    colorName: "Golden Yellow",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#FFF1C9", "#F9E2A0", "#FBE9B7"], accent: "#E9B949", texture: "dust", swatch: "#F2C94C", ink: "#171310" },
  },
  {
    id: "caramel",
    name: "Caramel",
    description: "Rich, buttery caramel sweetness with a deliciously crisp finish.",
    category: "Sweet",
    filters: ["sweet"],
    colorName: "Caramel Brown",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#D08A3A", "#C27A2C", "#DA9A4C"], accent: "#8E4A16", texture: "drizzle", swatch: "#A85C24", ink: "#FFF5DF" },
  },
  {
    id: "fruity",
    name: "Fruity",
    description: "A colorful explosion of fruity sweetness in every handful.",
    category: "Fruity",
    filters: ["fruity", "sweet"],
    colorName: "Multicolor",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#F26D8F", "#7FD1F2", "#9BE07A", "#FFD45C", "#B78BEF", "#FF9F5A"], accent: "#FFFFFF", texture: "multi", swatch: "#E85D9B", ink: "#FFFFFF" },
  },
  {
    id: "chicago-mix",
    name: "Chicago Mix",
    description: "The perfect combination of rich caramel and savory cheddar.",
    category: "Sweet & Savory",
    filters: ["sweet", "savory", "specialty"],
    colorName: "Orange and Caramel",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#F08A1C", "#D08A3A", "#F59B2F", "#C27A2C"], accent: "#8E4A16", texture: "multi", swatch: "#E07A1F", ink: "#FFFFFF" },
  },
  {
    id: "dill-pickle",
    name: "Dill Pickle",
    description: "Tangy, bold, and packed with pickle-inspired flavor.",
    category: "Savory",
    filters: ["savory", "specialty"],
    colorName: "Pickle Green",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#C9E39A", "#B5D97A", "#D7EBB0"], accent: "#5E8C2A", texture: "speckle", swatch: "#7FAF3A", ink: "#171310" },
  },
  {
    id: "chile-lime",
    name: "Chile Lime",
    description: "A bold Takis-style combination of fiery chile and tangy lime.",
    category: "Spicy",
    filters: ["spicy", "specialty"],
    colorName: "Vibrant Red",
    heat: 2,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#F4A28C", "#EE8670", "#F7C2B2"], accent: "#C81016", texture: "swirl", swatch: "#D9322A", ink: "#FFFFFF" },
  },
  {
    id: "churro",
    name: "Churro",
    description:
      "A cinnamon-sugar-inspired crunch that tastes like your favorite fairground dessert.",
    category: "Sweet",
    filters: ["sweet"],
    colorName: "Cinnamon Brown",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#E8C08A", "#DDB074", "#F0CF9E"], accent: "#8A4B1F", texture: "dust", swatch: "#9C5A2B", ink: "#FFF5DF" },
  },
  {
    id: "white-cheddar",
    name: "White Cheddar",
    description: "Smooth, savory white cheddar flavor with a satisfying crunch.",
    category: "Savory",
    filters: ["savory"],
    colorName: "Ivory White",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#FFFBEF", "#F6F0DC", "#FBF6E6"], accent: "#D9CFA8", texture: "dust", swatch: "#EFE6C9", ink: "#171310" },
  },
  {
    id: "jalapeno-cheddar",
    name: "Jalapeño Cheddar",
    description: "A delicious combination of cheesy goodness and jalapeño heat.",
    category: "Spicy",
    filters: ["spicy", "savory"],
    colorName: "Green and Orange",
    heat: 1,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#F59B2F", "#F2A541", "#A6C76A"], accent: "#3E7A1E", texture: "speckle", swatch: "#5E9A2C", ink: "#FFFFFF" },
  },
  {
    id: "cheddar",
    name: "Cheddar",
    description: "Bold, cheesy, savory flavor made for serious snack lovers.",
    category: "Savory",
    filters: ["savory"],
    colorName: "Cheddar Orange",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#F7931E", "#F5A132", "#FB8C15"], accent: "#D96A06", texture: "dust", swatch: "#F28A16", ink: "#171310" },
  },
  {
    id: "strawberry-cheesecake",
    name: "Strawberry Cheesecake",
    description:
      "A dessert-inspired combination of sweet strawberry and creamy cheesecake flavor.",
    category: "Sweet",
    filters: ["sweet", "specialty"],
    colorName: "Strawberry Pink",
    heat: 0,
    collection: "menu",
    available: true,
    price: null,
    visual: { kernels: ["#F8B4C8", "#FFF4F0", "#F49AB5"], accent: "#E04E7A", texture: "swirl", swatch: "#EC6F98", ink: "#FFFFFF" },
  },

  // ─────────────────── THE KING'S TEST KITCHEN (DEMO CONCEPTS) ───────────────────
  // Replace, rename, or delete freely. Set `available: false` to hide one.
  concept("cookies-and-cream", "Cookies & Cream", "Chocolate cookie crumble over a creamy vanilla coating.", "Sweet", ["sweet"], 0, ["#F4F0EA", "#E9E3DA"], "#2B211C", "speckle", "#3A2E28", "#FFFFFF"),
  concept("cotton-candy", "Cotton Candy", "Carnival-sweet pink and blue fluff in kernel form.", "Sweet", ["sweet", "fruity"], 0, ["#F9B9D6", "#A9DDF7", "#F7C9E0"], "#FFFFFF", "multi", "#F49AC6", "#171310"),
  concept("birthday-cake", "Birthday Cake", "Vanilla frosting flavor with a confetti of sprinkles.", "Sweet", ["sweet", "specialty"], 0, ["#FFF6E5", "#FCEFD6"], "#E8457B", "speckle", "#F6B7C9", "#171310"),
  concept("chocolate-drizzle", "Chocolate Drizzle", "Classic kettle corn finished with ribbons of chocolate.", "Sweet", ["sweet"], 0, ["#FFF1C9", "#F9E2A0"], "#4A2A17", "drizzle", "#5A3420", "#FFFFFF"),
  concept("salted-caramel", "Salted Caramel", "Deep caramel with a flaky, salty finish.", "Sweet & Salty", ["sweet", "savory"], 0, ["#C8853A", "#D59448"], "#FFFFFF", "speckle", "#B46F2A", "#FFFFFF"),
  concept("buffalo-ranch", "Buffalo Ranch", "Tangy buffalo heat cooled down with herby ranch.", "Spicy", ["spicy", "savory"], 2, ["#F08A4B", "#F39C61"], "#B3260F", "speckle", "#E06A2B", "#FFFFFF"),
  concept("flamin-cheddar", "Flamin' Cheddar", "Cheddar turned all the way up with fiery red heat.", "Spicy", ["spicy", "savory"], 3, ["#F2502E", "#E8402A", "#F5683F"], "#9B0E0E", "dust", "#D7261E", "#FFFFFF"),
  concept("blue-raspberry", "Blue Raspberry", "Bright, tart-sweet blue raspberry candy coating.", "Fruity", ["fruity", "sweet"], 0, ["#5CC3F0", "#47B4E8"], "#1C7DB8", "plain", "#2F9FDD", "#FFFFFF"),
  concept("green-apple", "Green Apple", "Sour-sweet green apple candy crunch.", "Fruity", ["fruity", "sweet"], 0, ["#A6E06A", "#95D65A"], "#4E9A1E", "plain", "#7BC043", "#171310"),
  concept("watermelon", "Watermelon", "Juicy watermelon candy flavor, summer in a bag.", "Fruity", ["fruity", "sweet"], 0, ["#FF7A8A", "#FF8F9C", "#8FD36B"], "#2B7A2B", "multi", "#F25C6E", "#FFFFFF"),
  concept("cinnamon-toast", "Cinnamon Toast", "Buttery cinnamon-sugar breakfast vibes.", "Sweet", ["sweet"], 0, ["#EBC48F", "#E2B57A"], "#8A4B1F", "dust", "#C98B4E", "#171310"),
  concept("peanut-butter-chocolate", "Peanut Butter Chocolate", "Roasted peanut butter coating with a chocolate drizzle.", "Sweet", ["sweet", "specialty"], 0, ["#D9A55E", "#CF9850"], "#4A2A17", "drizzle", "#B9824A", "#FFFFFF"),
  concept("hot-honey", "Hot Honey", "Golden honey sweetness with a chile kick.", "Spicy", ["spicy", "sweet"], 2, ["#F5C04A", "#F0B23A"], "#C81016", "speckle", "#E8A317", "#171310"),
  concept("maple-bacon", "Maple Bacon", "Sweet maple glaze with a smoky, savory finish.", "Sweet & Savory", ["sweet", "savory", "specialty"], 0, ["#C98A44", "#BF7C36"], "#7A2E14", "speckle", "#A8642C", "#FFFFFF"),
  concept("pumpkin-spice", "Pumpkin Spice", "Warm autumn spices over a pumpkin-sweet coating.", "Seasonal", ["seasonal", "sweet"], 0, ["#EE9A4A", "#E68B3A"], "#8A4B1F", "dust", "#D9772B", "#FFFFFF"),
  concept("peppermint-crunch", "Peppermint Crunch", "Cool peppermint with crushed candy-cane crunch.", "Seasonal", ["seasonal", "sweet"], 0, ["#FFFFFF", "#FBEFEF"], "#D21F2B", "swirl", "#E0414B", "#FFFFFF"),
];

function concept(
  id: string,
  name: string,
  description: string,
  category: string,
  filters: FlavorFilter[],
  heat: 0 | 1 | 2 | 3,
  kernels: string[],
  accent: string,
  texture: KernelTexture,
  swatch: string,
  ink: string,
): Flavor {
  return {
    id,
    name,
    description,
    category,
    filters,
    colorName: "",
    heat,
    collection: "test-kitchen",
    available: true,
    price: null,
    visual: { kernels, accent, texture, swatch, ink },
  };
}

// ───────────────────────── helpers ─────────────────────────
export const menuFlavors = flavors.filter((f) => f.collection === "menu" && f.available);
export const testKitchenFlavors = flavors.filter(
  (f) => f.collection === "test-kitchen" && f.available,
);

const byId = new Map(flavors.map((f) => [f.id, f]));
export function getFlavor(id: string): Flavor | undefined {
  return byId.get(id);
}
