"use client";

import { useEffect } from "react";
import { useBag } from "./BagProvider";

/** Empties the bag once an order is confirmed as paid. */
export function ClearBag() {
  const { clear, hydrated } = useBag();
  useEffect(() => {
    if (hydrated) clear();
  }, [hydrated, clear]);
  return null;
}
