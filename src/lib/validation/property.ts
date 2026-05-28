import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(3, "Title is required"),
  price: z.coerce.number().nonnegative("Price must be positive"),
  location: z.string().min(2, "Location is required"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  bedrooms: z.coerce.number().int().min(0),
  bathrooms: z.coerce.number().int().min(0),
  square_meters: z.coerce.number().int().min(1),
  property_type: z.string().min(2, "Property type is required"),
  status: z.enum(["sale", "rent", "sold"]),
  featured: z.preprocess((value) => value === "true" || value === true || value === "on", z.boolean()).default(false),
  amenities: z
    .string()
    .optional()
    .transform((value) =>
      (value || "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
    ),
  existing_images: z
    .string()
    .optional()
    .transform((value) => {
      if (!value) return [];
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
      } catch {
        return [];
      }
    })
});

export type PropertyInput = z.infer<typeof propertySchema>;
