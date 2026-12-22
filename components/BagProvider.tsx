"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getFlavor } from "@/data/flavors";
import type { BagItem, NewBagItem } from "@/lib/types";
import { uid } from "@/lib/utils";

const STORAGE_KEY = "kettle-king-bag-v1";

interface Toast {
  id: number;
  message: string;
}

interface BagContextValue {
  items: BagItem[];
  hydrated: boolean;
  count: number;
  bump: number;
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: NewBagItem) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  toast: (message: string) => void;
  toasts: Toast[];
}

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // drop anything no longer sold (old mixes, gift boxes, retired flavors)
        if (Array.isArray(parsed)) setItems(parsed.filter((p) => p?.kind === "flavor" && getFlavor(p.flavorId)?.available));
      }
    } catch {
      /* storage unavailable */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable */
    }
  }, [items, hydrated]);

  const toast = useCallback((message: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const addItem = useCallback<BagContextValue["addItem"]>((item) => {
    setItems((prev) => {
      // merge plain flavor bags of the same flavor
      const existing = prev.find((p) => p.flavorId === item.flavorId);
      if (existing) return prev.map((p) => (p === existing ? { ...p, qty: Math.min(99, p.qty + item.qty) } : p));
      return [...prev, { ...item, id: item.id ?? uid(item.kind) } as BagItem];
    });
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, Math.min(99, qty)) } : p)));
  }, []);

  const removeItem = useCallback((id: string) => setItems((prev) => prev.filter((p) => p.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<BagContextValue>(
    () => ({
      items,
      hydrated,
      count: items.reduce((a, i) => a + i.qty, 0),
      bump,
      isOpen,
      openBag: () => setOpen(true),
      closeBag: () => setOpen(false),
      addItem,
      setQty,
      removeItem,
      clear,
      toast,
      toasts,
    }),
    [items, hydrated, bump, isOpen, addItem, setQty, removeItem, clear, toast, toasts],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
