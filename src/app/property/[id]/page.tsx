import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bath, BedDouble, CheckCircle2, MapPin, Ruler } from "lucide-react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { InquiryForm } from "@/components/properties/inquiry-form";
import { PropertyGallery } from "@/components/properties/property-gallery";
import { getProperty } from "@/lib/properties";
import { absoluteUrl, formatCurrency } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    return { title: "Property not found" };
  }

  return {
    title: property.title,
    description: property.description,
    openGraph: {
      title: `${property.title} | Monteverde Homes`,
      description: property.description,
      url: absoluteUrl(`/property/${property.id}`),
      images: property.images[0] ? [{ url: property.images[0], width: 1600, height: 900, alt: property.title }] : []
    }
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) notFound();

  return (
    <>
      <Header />
      <main className="pt-20">
        <PropertyGallery images={property.images} title={property.title} />
        <section className="border-b border-outline-variant/10 bg-white py-12 dark:bg-charcoal-black">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-gutter px-margin-mobile md:px-margin-desktop">
            <div>
              <div className="mb-3 flex items-center gap-2 text-on-surface-variant">
                <MapPin className="h-4 w-4 text-metallic-gold" />
                <span className="font-label-caps text-label-caps uppercase">{property.location}</span>
              </div>
              <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg">{property.title}</h1>
            </div>
            <div className="text-left md:text-right">
              <span className="mb-1 block font-label-caps text-label-caps uppercase text-on-surface-variant">{property.status}</span>
              <span className="font-headline-lg text-headline-lg text-primary dark:text-stucco-white">{formatCurrency(property.price)}</span>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-margin-mobile py-section-gap md:px-margin-desktop">
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 space-y-12 lg:col-span-8">
              <div className="grid grid-cols-3 gap-4 border border-outline-variant/10 bg-white p-6 dark:bg-charcoal-black md:gap-8">
                <Metric icon={<BedDouble />} value={property.bedrooms} label="Bedrooms" />
                <Metric icon={<Bath />} value={property.bathrooms} label="Bathrooms" />
                <Metric icon={<Ruler />} value={property.square_meters} label="Sq M" />
              </div>
              <div>
                <h2 className="mb-8 font-headline-md text-headline-md">Architectural Elegance</h2>
                <div className="space-y-6 font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
                  {property.description.split("\n").map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-8 border-b border-outline-variant/30 pb-4 font-label-caps text-label-caps uppercase">Key Features</h3>
                <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-3">
                  {property.amenities.map((amenity) => (
                    <div className="flex items-center gap-3" key={amenity}>
                      <CheckCircle2 className="h-4 w-4 text-metallic-gold" />
                      <span className="font-body-md text-body-md">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <InquiryForm propertyTitle={property.title} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Metric({ icon, value, label }: { icon: React.ReactElement; value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="text-metallic-gold">{icon}</span>
      <span className="font-price-display text-price-display">{value.toLocaleString()}</span>
      <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">{label}</span>
    </div>
  );
}
