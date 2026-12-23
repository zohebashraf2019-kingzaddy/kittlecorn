"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { money } from "@/lib/utils";
import { DEMO_KEY } from "./CheckoutForm";
import { useBag } from "./BagProvider";
import { OrderReceipt, type Receipt } from "./OrderReceipt";

/** Demo stand-in for Square's payment page and for the finished order. */
export function DemoOrder({ step }: { step: "pay" | "done" }) {
  const [order, setOrder] = useState<Receipt | null | undefined>(undefined);
  const { clear, hydrated } = useBag();
  useEffect(() => {
    try {
      setOrder(JSON.parse(sessionStorage.getItem(DEMO_KEY) ?? "null"));
    } catch {
      setOrder(null);
    }
  }, []);
  useEffect(() => {
    if (step === "done" && order && hydrated) clear();
  }, [step, order, hydrated, clear]);

  if (order === undefined) return null;
  if (!order)
    return (
      <div className="card p-8 text-center">
        <p className="font-semibold">There&apos;s no demo order to show.</p>
        <Link href="/checkout" className="btn-royal mt-4">
          Back to checkout
        </Link>
      </div>
    );
  if (step === "done") return <OrderReceipt order={order} title="Demo order complete" note="This is what a customer sees after paying. No payment was taken and no order was placed." />;
  return (
    <div className="card p-6 text-center sm:p-10">
      <h1 className="font-display text-3xl font-black">Square payment page goes here</h1>
      <p className="mt-3 text-ink/70">Once Kettle King&apos;s Square account is connected, customers pay here by card, Apple Pay, Google Pay, or Cash App Pay.</p>
      <p className="mt-6 font-display text-5xl font-black text-royal">{money(order.totalCents / 100)}</p>
      <p className="mt-1 text-sm text-ink/60">Flat rate, no sales tax added</p>
      <Link href="/checkout/complete?demo=1" className="btn-royal mt-8 w-full">
        Finish demo payment
      </Link>
      <Link href="/checkout" className="mt-4 inline-block text-sm font-semibold underline">
        Back to checkout
      </Link>
    </div>
  );
}
