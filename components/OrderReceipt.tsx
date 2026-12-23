import Link from "next/link";
import { money } from "@/lib/utils";
import { business } from "@/data/business";
import { CrownIcon } from "./icons";

export interface Receipt {
  reference: string;
  lines: { name: string; qty: number; unitCents: number }[];
  totalCents: number;
  pickupLabel: string;
}

export function OrderReceipt({ order, title, note }: { order: Receipt; title: string; note: string }) {
  return (
    <div className="card p-6 sm:p-10">
      <div className="text-center">
        <CrownIcon className="mx-auto h-10 w-14" />
        <h1 className="mt-4 font-display text-4xl font-black">{title}</h1>
        <p className="mt-3 text-ink/70">{note}</p>
        <p className="mt-4 text-sm">
          Order number <strong>{order.reference}</strong>
        </p>
      </div>
      <ul className="mt-6 divide-y divide-gold/30 border-y border-gold/40">
        {order.lines.map((l) => (
          <li key={l.name} className="flex justify-between gap-4 py-3">
            <span>
              {l.qty} × {l.name}
            </span>
            <span className="font-bold">{money((l.qty * l.unitCents) / 100)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between text-lg font-bold">
        <span>Total</span>
        <span className="text-royal">{money(order.totalCents / 100)}</span>
      </p>
      <p className="mt-4 rounded-2xl bg-cream p-4 text-sm">
        <strong>Pickup:</strong> {order.pickupLabel}. Kettle King will contact you to confirm the time and place. Questions? Call or text {business.phoneDisplay}.
      </p>
      <Link href="/" className="btn-royal mt-6 w-full">
        Back to Kettle King
      </Link>
    </div>
  );
}
