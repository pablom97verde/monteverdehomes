export type PropertyStatus = "sale" | "rent" | "sold";

export type Property = {
  id: string;
  title: string;
  price: number;
  location: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  square_meters: number;
  property_type: string;
  status: PropertyStatus;
  featured: boolean;
  images: string[];
  amenities: string[];
  created_at: string;
  updated_at?: string;
};

export type PropertyFilters = {
  q?: string;
  location?: string;
  type?: string;
  bedrooms?: string;
  minPrice?: string;
  maxPrice?: string;
};
