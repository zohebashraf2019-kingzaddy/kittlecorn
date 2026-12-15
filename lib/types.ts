import type { ExperienceId, LabelColorId } from "@/data/settings";

export interface MixPart {
  flavorId: string;
  pct: number;
}

export interface FlavorBagItem {
  id: string;
  kind: "flavor";
  flavorId: string;
  qty: number;
}

export interface MixBagItem {
  id: string;
  kind: "mix";
  experience: ExperienceId;
  name: string;
  parts: MixPart[];
  sizeId: string;
  qty: number;
  sweetness?: string;
  spice?: string;
  seasoning?: string;
  packaging: string;
  labelColor: LabelColorId;
  notes?: string;
}

export interface GiftBoxBagItem {
  id: string;
  kind: "giftbox";
  promoId: string;
  flavorIds: string[];
  recipient?: string;
  message?: string;
  pickupDate?: string;
  qty: number;
  unitPrice: number;
}

export type BagItem = FlavorBagItem | MixBagItem | GiftBoxBagItem;

/** A bag item before it gets an id (distributes over the union). */
export type NewBagItem = BagItem extends infer T ? (T extends BagItem ? Omit<T, "id"> & { id?: string } : never) : never;
