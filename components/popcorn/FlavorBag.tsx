import Image from "next/image";
import { bagPhoto, getFlavor } from "@/data/flavors";
import { cn } from "@/lib/utils";

/** Product picture of a flavor's gold bag (transparent background). */
export function FlavorBag({ flavorId, className, sizes = "240px" }: { flavorId: string; className?: string; sizes?: string }) {
  const f = getFlavor(flavorId);
  if (!f) return null;
  return <Image src={bagPhoto(f.id)} alt={`Bag of ${f.name} kettle corn`} width={650} height={1100} sizes={sizes} className={cn("object-contain", className)} />;
}
