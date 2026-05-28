import { unstable_noStore as noStore } from "next/cache";
import { demoProperties } from "@/lib/demo-data";
import { createPublicSupabase } from "@/lib/supabase/server";
import type { Property, PropertyFilters } from "@/lib/types";

const TABLE = "properties";

export async function getProperties(filters: PropertyFilters = {}): Promise<Property[]> {
  noStore();
  const supabase = createPublicSupabase();

  if (!supabase) {
    return filterDemo(filters);
  }

  let query = supabase.from(TABLE).select("*").order("featured", { ascending: false }).order("created_at", { ascending: false });

  if (filters.q) query = query.ilike("title", `%${filters.q}%`);
  if (filters.location) query = query.ilike("location", `%${filters.location}%`);
  if (filters.type) query = query.eq("property_type", filters.type);
  if (filters.bedrooms) query = query.gte("bedrooms", Number(filters.bedrooms));
  if (filters.minPrice) query = query.gte("price", Number(filters.minPrice));
  if (filters.maxPrice) query = query.lte("price", Number(filters.maxPrice));

  const { data, error } = await query;
  if (error) {
    console.error(error);
    return filterDemo(filters);
  }

  return (data || []) as Property[];
}

export async function getProperty(id: string): Promise<Property | null> {
  noStore();
  const supabase = createPublicSupabase();

  if (!supabase) {
    return demoProperties.find((property) => property.id === id) || null;
  }

  const { data, error } = await supabase.from(TABLE).select("*").eq("id", id).single();
  if (error) {
    console.error(error);
    return demoProperties.find((property) => property.id === id) || null;
  }

  return data as Property;
}

function filterDemo(filters: PropertyFilters) {
  return demoProperties.filter((property) => {
    const q = filters.q?.toLowerCase();
    const location = filters.location?.toLowerCase();
    const type = filters.type?.toLowerCase();
    const minBedrooms = filters.bedrooms ? Number(filters.bedrooms) : 0;
    const minPrice = filters.minPrice ? Number(filters.minPrice) : 0;
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : Number.POSITIVE_INFINITY;

    return (
      (!q || property.title.toLowerCase().includes(q)) &&
      (!location || property.location.toLowerCase().includes(location)) &&
      (!type || property.property_type.toLowerCase() === type) &&
      property.bedrooms >= minBedrooms &&
      property.price >= minPrice &&
      property.price <= maxPrice
    );
  });
}
