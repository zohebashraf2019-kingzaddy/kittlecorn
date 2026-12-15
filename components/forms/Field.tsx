import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({ label, htmlFor, error, children, className, optional }: { label: string; htmlFor: string; error?: string; children: ReactNode; className?: string; optional?: boolean }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">
        {label} {optional && <span className="font-normal text-ink/45">(optional)</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const fieldCls = (err?: unknown) => cn("field", Boolean(err) && "!border-royal ring-4 ring-royal/10");
