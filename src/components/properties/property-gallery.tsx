"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PropertyGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const safeImages = images.length ? images : ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"];

  function move(direction: -1 | 1) {
    setActive((current) => (current + direction + safeImages.length) % safeImages.length);
  }

  return (
    <section className="relative h-[78vh] min-h-[620px] overflow-hidden bg-charcoal-black">
      <Image src={safeImages[active]} alt={`${title} image ${active + 1}`} fill priority className="object-cover opacity-90 transition-opacity duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-black/70 to-transparent" />
      {safeImages.length > 1 ? (
        <div className="absolute bottom-10 right-margin-mobile z-10 flex gap-4 md:right-margin-desktop">
          <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous image" className="border-stucco-white/30 text-stucco-white hover:bg-stucco-white hover:text-charcoal-black">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next image" className="border-stucco-white/30 text-stucco-white hover:bg-stucco-white hover:text-charcoal-black">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      ) : null}
      <div className="gallery-mask absolute bottom-8 left-0 right-0 hidden gap-3 overflow-x-auto px-margin-desktop md:flex">
        {safeImages.map((image, index) => (
          <button
            key={image}
            className={`relative h-20 w-32 shrink-0 overflow-hidden border transition-all ${index === active ? "border-metallic-gold opacity-100" : "border-stucco-white/20 opacity-60"}`}
            onClick={() => setActive(index)}
            aria-label={`Open image ${index + 1}`}
          >
            <Image src={image} alt="" fill sizes="128px" className="object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}
