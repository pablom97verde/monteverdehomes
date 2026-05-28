"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function PropertyCard({ property, index }: { property: Property; index: number }) {
  const image = property.images[0] || "/placeholder.svg";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
      className="group border border-outline-variant/10 bg-white transition-shadow duration-300 hover:shadow-2xl hover:shadow-charcoal-black/10 dark:bg-charcoal-black"
    >
      <Link href={`/property/${property.id}`} className="block">
        <div className="relative h-[360px] overflow-hidden bg-surface-variant">
          <Image src={image} alt={property.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute left-5 top-5 flex gap-2">
            {property.featured ? (
              <span className="bg-metallic-gold px-3 py-2 font-label-caps text-[10px] uppercase tracking-widest text-white">Featured</span>
            ) : null}
            <span className="bg-charcoal-black/80 px-3 py-2 font-label-caps text-[10px] uppercase tracking-widest text-stucco-white backdrop-blur">
              {property.status}
            </span>
          </div>
        </div>
        <div className="space-y-5 p-7">
          <div>
            <div className="mb-3 flex items-center gap-2 text-on-surface-variant">
              <MapPin className="h-4 w-4 text-metallic-gold" />
              <span className="font-label-caps text-label-caps uppercase">{property.location}</span>
            </div>
            <h3 className="font-headline-md text-headline-md transition-colors group-hover:text-metallic-gold">{property.title}</h3>
          </div>
          <p className="line-clamp-2 font-body-md text-body-md text-on-surface-variant">{property.description}</p>
          <div className="flex flex-wrap gap-5 border-y border-outline-variant/10 py-5 text-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-metallic-gold" />
              {property.bedrooms}
            </span>
            <span className="inline-flex items-center gap-2">
              <Bath className="h-4 w-4 text-metallic-gold" />
              {property.bathrooms}
            </span>
            <span className="inline-flex items-center gap-2">
              <Ruler className="h-4 w-4 text-metallic-gold" />
              {property.square_meters} m2
            </span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">{property.property_type}</span>
            <span className="font-price-display text-price-display text-primary dark:text-stucco-white">{formatCurrency(property.price)}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
