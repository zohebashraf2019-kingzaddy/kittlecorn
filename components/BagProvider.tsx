"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { BagItem, GiftBoxBagItem, MixBagItem, MixPart, NewBagItem } from "@/lib/types";
import { uid } from "@/lib/utils";

const STORAGE_KEY = "kettle-king-bag-v1";

export interface BuilderPreset {
  nonce: number;
  parts: MixPart[];
  name?: string;
  editing?: MixBagItem;
  /** "append" adds the flavor(s) to the current selection instead of replacing it. */
  mode?: "replace" | "append";
}

export interface GiftPreset {
  nonce: number;
  editing: GiftBoxBagItem;
}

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
  replaceItem: (item: BagItem) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  builderPreset: BuilderPreset | null;
  sendToBuilder: (parts: MixPart[], name?: string, mode?: "replace" | "append") => void;
  editMix: (item: MixBagItem) => void;
  giftPreset: GiftPreset | null;
  editGift: (item: GiftBoxBagItem) => void;
  toast: (message: string) => void;
  toasts: Toast[];
}

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [builderPreset, setBuilderPreset] = useState<BuilderPreset | null>(null);
  const [giftPreset, setGiftPreset] = useState<GiftPreset | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);
  const router = useRouter();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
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
      if (item.kind === "flavor") {
        const existing = prev.find((p) => p.kind === "flavor" && p.flavorId === item.flavorId);
        if (existing) return prev.map((p) => (p === existing ? { ...p, qty: Math.min(99, p.qty + item.qty) } : p));
      }
      return [...prev, { ...item, id: item.id ?? uid(item.kind) } as BagItem];
    });
    setBump((b) => b + 1);
  }, []);

  const replaceItem = useCallback((item: BagItem) => {
    setItems((prev) => (prev.some((p) => p.id === item.id) ? prev.map((p) => (p.id === item.id ? item : p)) : [...prev, item]));
    setBump((b) => b + 1);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, Math.min(99, qty)) } : p)));
  }, []);

  const removeItem = useCallback((id: string) => setItems((prev) => prev.filter((p) => p.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const scrollTo = useCallback(
    (hash: string) => {
      if (typeof window === "undefined") return;
      if (window.location.pathname !== "/") {
        router.push(`/${hash}`);
        return;
      }
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [router],
  );

  const sendToBuilder = useCallback((parts: MixPart[], name?: string, mode: "replace" | "append" = "replace") => {
    setBuilderPreset({ nonce: Date.now(), parts, name, mode });
    setOpen(false);
    setTimeout(() => scrollTo("#build"), 60);
  }, [scrollTo]);

  const editMix = useCallback((item: MixBagItem) => {
    setBuilderPreset({ nonce: Date.now(), parts: item.parts, name: item.name, editing: item });
    setOpen(false);
    setTimeout(() => scrollTo("#build"), 60);
  }, [scrollTo]);

  const editGift = useCallback((item: GiftBoxBagItem) => {
    setGiftPreset({ nonce: Date.now(), editing: item });
    setOpen(false);
    setTimeout(() => scrollTo("#gifts"), 60);
  }, [scrollTo]);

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
      replaceItem,
      setQty,
      removeItem,
      clear,
      builderPreset,
      sendToBuilder,
      editMix,
      giftPreset,
      editGift,
      toast,
      toasts,
    }),
    [items, hydrated, bump, isOpen, addItem, replaceItem, setQty, removeItem, clear, builderPreset, sendToBuilder, editMix, giftPreset, editGift, toast, toasts],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
