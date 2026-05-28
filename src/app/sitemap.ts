import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/properties";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getProperties();

  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1
    },
    ...properties.map((property) => ({
      url: absoluteUrl(`/property/${property.id}`),
      lastModified: new Date(property.updated_at || property.created_at),
      changeFrequency: "weekly" as const,
      priority: property.featured ? 0.9 : 0.7
    }))
  ];
}
