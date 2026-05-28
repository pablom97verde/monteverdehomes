import Link from "next/link";
import { Heart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline-variant/10 bg-surface/80 backdrop-blur-md dark:bg-charcoal-black/80">
      <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-margin-mobile md:px-margin-desktop">
        <Link href="/" className="font-headline-md text-xl font-bold tracking-tighter text-primary dark:text-stucco-white md:text-2xl">
          MONTEVERDE HOMES
        </Link>
        <div className="hidden items-center gap-10 md:flex">
          <Link className="border-b border-metallic-gold pb-1 font-body-md text-label-caps uppercase tracking-widest text-metallic-gold" href="/#listings">
            Listings
          </Link>
          <Link className="font-body-md text-label-caps uppercase tracking-widest text-on-surface-variant transition-colors hover:text-metallic-gold" href="/#services">
            Services
          </Link>
          <Link className="font-body-md text-label-caps uppercase tracking-widest text-on-surface-variant transition-colors hover:text-metallic-gold" href="/#about">
            About
          </Link>
          <Link className="font-body-md text-label-caps uppercase tracking-widest text-on-surface-variant transition-colors hover:text-metallic-gold" href="/#contact">
            Contact
          </Link>
        </div>
        <div className="flex items-center gap-3 md:gap-6">
          <a className="hidden text-primary transition-colors hover:text-metallic-gold dark:text-stucco-white sm:inline-flex" href="/#listings" aria-label="Search">
            <Search className="h-5 w-5" />
          </a>
          <button className="hidden text-primary transition-colors hover:text-metallic-gold dark:text-stucco-white sm:inline-flex" aria-label="Favorites">
            <Heart className="h-5 w-5" />
          </button>
          <Button asChild className="hidden md:inline-flex">
            <Link href="/#contact">Private Viewing</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/admin/dashboard">Admin</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
