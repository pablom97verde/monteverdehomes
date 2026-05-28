import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Ruler } from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/properties/property-card";
import { PropertyFilters } from "@/components/properties/property-filters";
import { getProperties } from "@/lib/properties";
import type { PropertyFilters as Filters } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export default async function HomePage({ searchParams }: { searchParams: Promise<Filters> }) {
  const filters = await searchParams;
  const properties = await getProperties(filters);
  const featured = properties.find((property) => property.featured) || properties[0];

  return (
    <>
      <Header />
      <main className="pt-20">
        {featured ? (
          <>
            <section className="relative h-[870px] overflow-hidden bg-charcoal-black">
              <Image src={featured.images[0]} alt={featured.title} fill priority className="object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-black/60 to-transparent" />
              <div className="absolute bottom-section-gap left-margin-mobile z-10 text-stucco-white md:left-margin-desktop">
                <span className="mb-4 block font-label-caps text-label-caps uppercase tracking-[0.3em] text-metallic-gold">Exclusive Listing</span>
                <h1 className="mb-4 font-display-lg text-headline-lg-mobile md:text-display-lg">{featured.title}</h1>
                <p className="max-w-xl font-body-lg text-body-lg opacity-80">{featured.description}</p>
                <Button asChild className="mt-8" size="lg">
                  <Link href={`/property/${featured.id}`}>View Residence</Link>
                </Button>
              </div>
            </section>
            <section className="border-b border-outline-variant/10 bg-white py-12 dark:bg-charcoal-black">
              <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-gutter px-margin-mobile md:px-margin-desktop">
                <div className="flex flex-wrap gap-8 md:gap-12">
                  <Spec icon={<BedDouble className="h-5 w-5" />} value={featured.bedrooms} label="Bedrooms" />
                  <Spec icon={<Bath className="h-5 w-5" />} value={featured.bathrooms} label="Bathrooms" />
                  <Spec icon={<Ruler className="h-5 w-5" />} value={featured.square_meters} label="Sq M" />
                </div>
                <div className="text-left md:text-right">
                  <span className="mb-1 block font-label-caps text-label-caps uppercase text-on-surface-variant">Price</span>
                  <span className="font-headline-lg text-headline-lg text-primary dark:text-stucco-white">{formatCurrency(featured.price)}</span>
                </div>
              </div>
            </section>
          </>
        ) : null}

        <section id="listings" className="mx-auto max-w-[1440px] px-margin-mobile py-section-gap md:px-margin-desktop">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block font-label-caps text-label-caps uppercase tracking-[0.3em] text-metallic-gold">Current Portfolio</span>
              <h2 className="font-headline-lg text-headline-lg">Luxury Listings</h2>
            </div>
            <p className="max-w-xl text-on-surface-variant">Curated residences with architectural merit, privacy and enduring value.</p>
          </div>
          <PropertyFilters filters={filters} />
          {properties.length ? (
            <div className="mt-12 grid gap-gutter lg:grid-cols-3">
              {properties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-outline-variant/10 bg-white p-12 text-center dark:bg-charcoal-black">
              <h3 className="font-headline-md text-headline-md">No properties found</h3>
              <p className="mt-3 text-on-surface-variant">Adjust your search filters to explore the portfolio.</p>
            </div>
          )}
        </section>

        <section id="services" className="bg-white py-section-gap text-center dark:bg-charcoal-black">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="mb-8 font-headline-lg text-headline-lg">Ready to experience true luxury?</h2>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="#contact">Book Private Viewing</Link>
              </Button>
              <Button size="lg" variant="outline">
                Download Brochure
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Spec({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-metallic-gold">{icon}</span>
      <div className="flex flex-col">
        <span className="font-price-display text-price-display">{value.toLocaleString()}</span>
        <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">{label}</span>
      </div>
    </div>
  );
}
