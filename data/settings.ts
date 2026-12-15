/**
 * SITE SETTINGS
 * ------------------------------------------------------------------
 * Bag sizes, label colors, packaging options, and the rule-based
 * "Find Your Perfect Pop" combinations live here.
 *
 * Bag sizes are DEMONSTRATION options — every size shows
 * "subject to availability" until the owner confirms it. Add a `price`
 * only once confirmed; otherwise the site shows "Price confirmed upon request".
 */

export interface BagSize {
  id: string;
  name: string;
  note: string;
  confirmed: boolean;
  price: number | null;
  /** Relative visual scale of the bag preview. */
  scale: number;
}

export const bagSizes: BagSize[] = [
  { id: "small", name: "Small Bag", note: "Snack size", confirmed: false, price: null, scale: 0.82 },
  { id: "regular", name: "Regular Bag", note: "Everyday favorite", confirmed: false, price: null, scale: 0.9 },
  { id: "large", name: "Large Bag", note: "Built for sharing", confirmed: false, price: null, scale: 0.97 },
  { id: "family", name: "Family Bag", note: "Movie night ready", confirmed: false, price: null, scale: 1.02 },
  { id: "party", name: "Party Size", note: "Feeds the crowd", confirmed: false, price: null, scale: 1.06 },
  { id: "bulk", name: "Custom Bulk Order", note: "Events & wholesale", confirmed: false, price: null, scale: 1.06 },
];

export const MAX_FLAVORS_PER_MIX = 4;

export const labelColors = [
  { id: "red", name: "Red", bg: "#C81016", ink: "#FFF5DF", ring: "#EFB72C" },
  { id: "gold", name: "Gold", bg: "#EFB72C", ink: "#171310", ring: "#FFD875" },
  { id: "black", name: "Black", bg: "#171310", ink: "#FFD875", ring: "#EFB72C" },
  { id: "pink", name: "Pink", bg: "#EC6F98", ink: "#FFFFFF", ring: "#FFD875" },
  { id: "blue", name: "Blue", bg: "#2F6FDD", ink: "#FFFFFF", ring: "#FFD875" },
  { id: "green", name: "Green", bg: "#2E7D46", ink: "#FFF5DF", ring: "#FFD875" },
] as const;

export type LabelColorId = (typeof labelColors)[number]["id"];

export const sweetnessOptions = ["Light", "Regular", "Extra Sweet"] as const;
export const spiceOptions = ["Mild", "Medium", "Hot", "Extra Hot"] as const;
export const seasoningOptions = ["Light", "Regular", "Extra"] as const;
export const packagingOptions = [
  "Standard Bag",
  "Gift Packaging",
  "Party Favor",
  "Custom Event Packaging",
] as const;

export const experienceOptions = [
  { id: "single", title: "Single Flavor", text: "One flavor, done royally." },
  { id: "mix", title: "Create Your Own Mix", text: "Blend up to four flavors in one bag." },
  { id: "bundle", title: "Build a Variety Bundle", text: "Separate bags of your picks." },
  { id: "surprise", title: "Surprise Me", text: "Let the King choose for you." },
] as const;

export type ExperienceId = (typeof experienceOptions)[number]["id"];

export const nameIdeas = ["The Reno Crunch", "Sweet Heat", "The Jackpot", "Midnight Munchies", "Royal Family Mix"];

/* ───────────── Find Your Perfect Pop (rule-based, no AI API) ───────────── */

export type Craving = "sweet" | "salty" | "spicy" | "fruity" | "everything";
export type Adventure = "classic" | "surprise" | "heat" | "wild";
export type Occasion =
  | "movie"
  | "personal"
  | "birthday"
  | "gift"
  | "family"
  | "school"
  | "corporate";

export interface RecommendationCombo {
  id: string;
  name: string;
  parts: { flavorId: string; pct: number }[];
  cravings: Craving[];
  adventure: Adventure[];
  occasions: Occasion[];
  why: string;
}

export const recommendationCombos: RecommendationCombo[] = [
  {
    id: "royal-classic",
    name: "The Royal Classic",
    parts: [{ flavorId: "classic-kettle", pct: 50 }, { flavorId: "caramel", pct: 50 }],
    cravings: ["sweet", "salty", "everything"],
    adventure: ["classic"],
    occasions: ["movie", "family", "personal", "gift", "corporate"],
    why: "Sweet-and-salty kettle corn meets buttery caramel — a can't-miss crowd pleaser.",
  },
  {
    id: "reno-jackpot",
    name: "The Reno Jackpot",
    parts: [{ flavorId: "caramel", pct: 40 }, { flavorId: "cheddar", pct: 40 }, { flavorId: "classic-kettle", pct: 20 }],
    cravings: ["salty", "sweet", "everything"],
    adventure: ["classic", "surprise"],
    occasions: ["movie", "family", "corporate", "personal"],
    why: "The sweet-savory jackpot: caramel and cheddar with a classic kettle base.",
  },
  {
    id: "desert-heat",
    name: "The Desert Heat",
    parts: [{ flavorId: "chile-lime", pct: 50 }, { flavorId: "jalapeno-cheddar", pct: 30 }, { flavorId: "cheddar", pct: 20 }],
    cravings: ["spicy", "salty"],
    adventure: ["heat", "wild"],
    occasions: ["movie", "personal", "birthday"],
    why: "Tangy chile lime and jalapeño cheddar bring the heat; cheddar keeps it rich.",
  },
  {
    id: "sweet-tooth",
    name: "The Sweet Tooth",
    parts: [{ flavorId: "strawberry-cheesecake", pct: 40 }, { flavorId: "churro", pct: 30 }, { flavorId: "caramel", pct: 30 }],
    cravings: ["sweet", "fruity"],
    adventure: ["surprise", "classic"],
    occasions: ["birthday", "gift", "family", "personal"],
    why: "A dessert table in a bag — strawberry cheesecake, churro, and caramel.",
  },
  {
    id: "pickle-king",
    name: "The Pickle King",
    parts: [{ flavorId: "dill-pickle", pct: 60 }, { flavorId: "white-cheddar", pct: 40 }],
    cravings: ["salty"],
    adventure: ["wild", "surprise"],
    occasions: ["personal", "movie", "school"],
    why: "Tangy dill pickle smoothed out with creamy white cheddar. Bold and unforgettable.",
  },
  {
    id: "nevada-sunset",
    name: "The Nevada Sunset",
    parts: [{ flavorId: "fruity", pct: 50 }, { flavorId: "strawberry-cheesecake", pct: 30 }, { flavorId: "classic-kettle", pct: 20 }],
    cravings: ["fruity", "sweet"],
    adventure: ["surprise", "wild"],
    occasions: ["birthday", "school", "family", "gift"],
    why: "Colorful fruity kernels and strawberry cheesecake — as bright as a desert sunset.",
  },
  {
    id: "kings-choice",
    name: "The King's Choice",
    parts: [{ flavorId: "caramel", pct: 40 }, { flavorId: "white-cheddar", pct: 30 }, { flavorId: "churro", pct: 30 }],
    cravings: ["everything", "sweet", "salty"],
    adventure: ["surprise", "classic"],
    occasions: ["gift", "corporate", "family"],
    why: "A little of everything: caramel, white cheddar, and churro in royal balance.",
  },
  {
    id: "silver-state-savory",
    name: "The Silver State Savory",
    parts: [{ flavorId: "cheddar", pct: 50 }, { flavorId: "white-cheddar", pct: 30 }, { flavorId: "classic-kettle", pct: 20 }],
    cravings: ["salty"],
    adventure: ["classic"],
    occasions: ["movie", "corporate", "school", "family"],
    why: "Double cheddar with a kettle-corn crunch — savory without the heat.",
  },
  {
    id: "fairground-royale",
    name: "The Fairground Royale",
    parts: [{ flavorId: "churro", pct: 50 }, { flavorId: "caramel", pct: 30 }, { flavorId: "classic-kettle", pct: 20 }],
    cravings: ["sweet"],
    adventure: ["classic", "surprise"],
    occasions: ["family", "school", "birthday", "movie"],
    why: "Cinnamon-sugar churro and caramel — the smell of the fair, bottled.",
  },
  {
    id: "sierra-spark",
    name: "The Sierra Spark",
    parts: [{ flavorId: "jalapeno-cheddar", pct: 50 }, { flavorId: "white-cheddar", pct: 30 }, { flavorId: "caramel", pct: 20 }],
    cravings: ["spicy", "salty", "everything"],
    adventure: ["heat", "surprise"],
    occasions: ["movie", "personal", "corporate"],
    why: "A gentle jalapeño warm-up balanced by cheddar and a touch of caramel.",
  },
  {
    id: "tahoe-twist",
    name: "The Tahoe Twist",
    parts: [{ flavorId: "fruity", pct: 40 }, { flavorId: "chile-lime", pct: 40 }, { flavorId: "classic-kettle", pct: 20 }],
    cravings: ["fruity", "spicy", "everything"],
    adventure: ["wild", "heat"],
    occasions: ["birthday", "personal", "movie"],
    why: "Sweet-fruity meets tangy chile lime — a wild combo for adventurous snackers.",
  },
  {
    id: "chicago-crown",
    name: "The Chicago Crown",
    parts: [{ flavorId: "chicago-mix", pct: 60 }, { flavorId: "classic-kettle", pct: 40 }],
    cravings: ["everything", "salty", "sweet"],
    adventure: ["classic"],
    occasions: ["movie", "family", "corporate", "gift"],
    why: "The Chicago classic, crowned with extra kettle-corn crunch.",
  },
];
