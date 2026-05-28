import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6 text-center">
      <div>
        <span className="mb-4 block font-label-caps text-label-caps uppercase tracking-[0.3em] text-metallic-gold">Monteverde Homes</span>
        <h1 className="font-headline-lg text-headline-lg">Residence not found</h1>
        <p className="mt-4 text-on-surface-variant">The listing may have been removed or is no longer public.</p>
        <Button asChild className="mt-8">
          <Link href="/">Return to listings</Link>
        </Button>
      </div>
    </main>
  );
}
