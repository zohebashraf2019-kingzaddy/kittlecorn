import Link from "next/link";
import { FlavorBag } from "@/components/popcorn/FlavorBag";

export default function NotFound() {
  return (
    <div className="container-kk flex flex-col items-center py-20 text-center">
      <FlavorBag flavorId="caramel" className="w-40" />
      <h1 className="section-title mt-6">This kernel didn&apos;t pop.</h1>
      <p className="mt-3 text-ink/70">The page you&apos;re looking for isn&apos;t here.</p>
      <Link href="/" className="btn-royal mt-8">
        Back to the Kingdom
      </Link>
    </div>
  );
}
