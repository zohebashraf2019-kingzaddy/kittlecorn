export interface BagItem {
  id: string;
  kind: "flavor";
  flavorId: string;
  qty: number;
}

/** A bag item before it gets an id. */
export type NewBagItem = Omit<BagItem, "id"> & { id?: string };
