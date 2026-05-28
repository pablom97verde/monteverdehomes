import type { Property } from "@/lib/types";

const heroImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAzu9Sw00IIQlDXZH7KYP9-En8H9d5vc_Vbigw0uUzNQhcdCrLpUQMU0iHIPL1qFzxrDcGvvsmDySwTW1P-QM0xr-8VGMeuMEf-o4wbVfS-Q7NN_q3WqOZagVnFXKvT2WTZXhMH9t0xArIF8AQ1NeX0nPnVvoLoaela9aLkCGwbrwRsEE97JFuAjcFl1PCXIzwk9qonchWJAuQorCFo6lKMuu4JNygwvazjHtc8Txx6frgay_UoSiPg68KhMX6U7CqNeMOETHdKsINH";

export const demoProperties: Property[] = [
  {
    id: "villa-de-la-luna",
    title: "Villa de la Luna",
    price: 18500000,
    location: "Amalfi Coast, Italy",
    description:
      "A masterwork of organic architecture perched above the Mediterranean, blending raw stone with ethereal glass. Designed for privacy, light and resort-grade entertaining.",
    bedrooms: 6,
    bathrooms: 8,
    square_meters: 1157,
    property_type: "Villa",
    status: "sale",
    featured: true,
    images: [
      heroImage,
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAh0mVrlQHv0JPajXOuYFn0GCpvsHMLdei_1MRe2C-90IbjZSqpUnfGqXv7o8zawRmpWtJJtYqv8gsGERzXDXTCkOohVPWhfhtZh5dJ1fZ-Z0S7XfKERqQZ5c1xccCmO854ycAm-E7eKtN-jNqQ4slj0mh5FR0dLFG-0ZPjPmAoaRnqqzdGbddryVRau4STbDg8Wm21SxJfCnvQ0cK_LQrP_CnhAhpTk3oKl0fHPiwHn88e5g_JLLmQQSgWKbolV0ntuAVTtxX2Hvc5",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCCTp0smMPlIk0NoczePsJxS0XGsZw1AHPorDWWea9lNYXmQX3DivJn_IyiqnABg5oJWnrb2qTQcJGw6rOW7alq9wyrO0bP1dRhh80WicDZPAbZ9npRit3q5Nl56u4AZ8zui0M040h0_0wPBaAVyzj6BCMD8SrudwfqBHlziSZgyxuPzYiVsFVIqwecZIBjz6PU3_pUumASC4BWuz1c3J8da2d-5m7UpSHn3nsdv8HigyBYSzYFOdR2d-VLsmxpvtuGVvSo0PZbA9E3"
    ],
    amenities: [
      "Climate Controlled Wine Cellar",
      "Subterranean 6-Car Gallery",
      "Smart Home Automation",
      "Zero-Edge Infinity Pool",
      "Private Beach Access",
      "Outdoor Cinema Kitchen"
    ],
    created_at: new Date().toISOString()
  },
  {
    id: "casa-travertine",
    title: "Casa Travertine",
    price: 7200000,
    location: "Marbella, Spain",
    description:
      "A quiet contemporary estate with layered gardens, warm stone interiors and a private courtyard pool minutes from the coast.",
    bedrooms: 5,
    bathrooms: 6,
    square_meters: 680,
    property_type: "Estate",
    status: "sale",
    featured: false,
    images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"],
    amenities: ["Garden suites", "Private gym", "Wine room", "Sea views"],
    created_at: new Date().toISOString()
  },
  {
    id: "atelier-penthouse",
    title: "Atelier Penthouse",
    price: 28000,
    location: "Monaco",
    description:
      "A fully serviced penthouse residence with panoramic terraces, gallery lighting and discreet concierge access.",
    bedrooms: 4,
    bathrooms: 5,
    square_meters: 420,
    property_type: "Penthouse",
    status: "rent",
    featured: false,
    images: ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop"],
    amenities: ["Concierge", "Private lift", "Harbor views", "Media lounge"],
    created_at: new Date().toISOString()
  }
];
