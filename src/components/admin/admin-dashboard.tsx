"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Edit3, ImagePlus, LogOut, Plus, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { createPropertyAction, deletePropertyAction, updatePropertyAction } from "@/app/admin/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { createBrowserSupabase } from "@/lib/supabase/browser";
import type { Property } from "@/lib/types";
import { cn, formatCurrency } from "@/lib/utils";

const formSchema = z.object({
  title: z.string().min(3),
  price: z.coerce.number().nonnegative(),
  location: z.string().min(2),
  description: z.string().min(20),
  bedrooms: z.coerce.number().int().min(0),
  bathrooms: z.coerce.number().int().min(0),
  square_meters: z.coerce.number().int().min(1),
  property_type: z.string().min(2),
  status: z.enum(["sale", "rent", "sold"]),
  featured: z.boolean(),
  amenities: z.string()
});

type FormValues = z.infer<typeof formSchema>;
type UploadImage = { id: string; file: File; preview: string };

const emptyValues: FormValues = {
  title: "",
  price: 0,
  location: "",
  description: "",
  bedrooms: 0,
  bathrooms: 0,
  square_meters: 1,
  property_type: "Villa",
  status: "sale",
  featured: false,
  amenities: ""
};

export function AdminDashboard({ properties, adminEmail }: { properties: Property[]; adminEmail: string }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Property | null>(null);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [uploads, setUploads] = useState<UploadImage[]>([]);
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: emptyValues
  });

  const featuredCount = useMemo(() => properties.filter((property) => property.featured).length, [properties]);

  function resetForm(property?: Property) {
    if (property) {
      setEditing(property);
      setExistingImages(property.images || []);
      form.reset({
        title: property.title,
        price: property.price,
        location: property.location,
        description: property.description,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        square_meters: property.square_meters,
        property_type: property.property_type,
        status: property.status,
        featured: property.featured,
        amenities: (property.amenities || []).join("\n")
      });
    } else {
      setEditing(null);
      setExistingImages([]);
      form.reset(emptyValues);
    }
    uploads.forEach((upload) => URL.revokeObjectURL(upload.preview));
    setUploads([]);
  }

  function submit(values: FormValues) {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => formData.set(key, String(value)));
    formData.set("existing_images", JSON.stringify(existingImages));
    uploads.forEach((upload) => formData.append("images", upload.file));

    startTransition(async () => {
      const result = editing ? await updatePropertyAction(editing.id, formData) : await createPropertyAction(formData);
      if (result.ok) {
        toast.success(result.message);
        resetForm();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  function deleteProperty(property: Property) {
    if (!window.confirm(`Delete ${property.title}?`)) return;
    startTransition(async () => {
      const result = await deletePropertyAction(property.id);
      if (result.ok) {
        toast.success(result.message);
        if (editing?.id === property.id) resetForm();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  async function signOut() {
    const supabase = createBrowserSupabase();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-surface text-on-surface">
      <header className="border-b border-outline-variant/10 bg-white dark:bg-charcoal-black">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-margin-mobile py-6 md:flex-row md:items-center md:justify-between md:px-margin-desktop">
          <div>
            <span className="mb-2 block font-label-caps text-label-caps uppercase tracking-[0.3em] text-metallic-gold">Admin Dashboard</span>
            <h1 className="font-headline-lg text-headline-lg">Monteverde Portfolio</h1>
            <p className="mt-2 text-sm text-on-surface-variant">{adminEmail}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="outline" onClick={() => resetForm()}>
              <Plus className="h-4 w-4" />
              New Property
            </Button>
            <Button type="button" onClick={signOut}>
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1440px] gap-gutter px-margin-mobile py-10 md:px-margin-desktop lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-5 grid gap-4 md:grid-cols-3">
            <Stat label="Properties" value={properties.length} />
            <Stat label="Featured" value={featuredCount} />
            <Stat label="Sold" value={properties.filter((property) => property.status === "sold").length} />
          </div>
          <div className="border border-outline-variant/10 bg-white dark:bg-charcoal-black">
            <div className="border-b border-outline-variant/10 p-5">
              <h2 className="font-headline-md text-headline-md">Listings</h2>
            </div>
            <div className="divide-y divide-outline-variant/10">
              {properties.length ? (
                properties.map((property) => (
                  <article key={property.id} className="grid gap-5 p-5 md:grid-cols-[160px_1fr_auto]">
                    <div className="relative h-32 overflow-hidden bg-surface-variant">
                      {property.images[0] ? <Image src={property.images[0]} alt={property.title} fill sizes="160px" className="object-cover" /> : null}
                    </div>
                    <div>
                      <div className="mb-2 flex flex-wrap gap-2">
                        <span className="bg-surface-container px-2 py-1 font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">{property.status}</span>
                        {property.featured ? <span className="bg-metallic-gold px-2 py-1 font-label-caps text-[10px] uppercase tracking-widest text-white">Featured</span> : null}
                      </div>
                      <h3 className="font-headline-md text-2xl">{property.title}</h3>
                      <p className="mt-1 text-sm text-on-surface-variant">{property.location}</p>
                      <p className="mt-3 font-price-display text-price-display">{formatCurrency(property.price)}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Button type="button" variant="outline" size="icon" onClick={() => resetForm(property)} aria-label={`Edit ${property.title}`}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button type="button" variant="destructive" size="icon" onClick={() => deleteProperty(property)} aria-label={`Delete ${property.title}`}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="p-10 text-center text-on-surface-variant">No properties yet. Add your first listing.</div>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <form className="sticky top-6 space-y-6 border border-outline-variant/10 bg-white p-6 dark:bg-charcoal-black" onSubmit={form.handleSubmit(submit)}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="mb-2 block font-label-caps text-label-caps uppercase tracking-[0.3em] text-metallic-gold">{editing ? "Edit" : "Create"}</span>
                <h2 className="font-headline-md text-headline-md">{editing ? editing.title : "Property"}</h2>
              </div>
              {editing ? (
                <Button type="button" variant="ghost" size="icon" onClick={() => resetForm()} aria-label="Cancel editing">
                  <X className="h-4 w-4" />
                </Button>
              ) : null}
            </div>

            <Field label="Title" error={form.formState.errors.title?.message}>
              <Input {...form.register("title")} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Price" error={form.formState.errors.price?.message}>
                <Input type="number" min="0" {...form.register("price")} />
              </Field>
              <Field label="Location" error={form.formState.errors.location?.message}>
                <Input {...form.register("location")} />
              </Field>
            </div>
            <Field label="Description" error={form.formState.errors.description?.message}>
              <Textarea rows={5} {...form.register("description")} />
            </Field>
            <div className="grid grid-cols-3 gap-4">
              <Field label="Beds" error={form.formState.errors.bedrooms?.message}>
                <Input type="number" min="0" {...form.register("bedrooms")} />
              </Field>
              <Field label="Baths" error={form.formState.errors.bathrooms?.message}>
                <Input type="number" min="0" {...form.register("bathrooms")} />
              </Field>
              <Field label="M2" error={form.formState.errors.square_meters?.message}>
                <Input type="number" min="1" {...form.register("square_meters")} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Type" error={form.formState.errors.property_type?.message}>
                <Input {...form.register("property_type")} />
              </Field>
              <Field label="Status" error={form.formState.errors.status?.message}>
                <select className="premium-input" {...form.register("status")}>
                  <option value="sale">Sale</option>
                  <option value="rent">Rent</option>
                  <option value="sold">Sold</option>
                </select>
              </Field>
            </div>
            <Field label="Amenities, one per line" error={form.formState.errors.amenities?.message}>
              <Textarea rows={4} {...form.register("amenities")} />
            </Field>
            <div className="flex items-center justify-between border border-outline-variant/10 p-4">
              <Label>Featured</Label>
              <Controller control={form.control} name="featured" render={({ field }) => <Switch checked={field.value} onCheckedChange={field.onChange} />} />
            </div>
            <ImageUploader existingImages={existingImages} setExistingImages={setExistingImages} uploads={uploads} setUploads={setUploads} />
            <Button className="w-full py-5" type="submit" disabled={isPending}>
              <Save className="h-4 w-4" />
              {isPending ? "Saving..." : editing ? "Update Property" : "Create Property"}
            </Button>
          </form>
        </aside>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-outline-variant/10 bg-white p-5 dark:bg-charcoal-black">
      <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">{label}</span>
      <strong className="mt-2 block font-headline-md text-headline-md">{value}</strong>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-xs text-error">{error}</p> : null}
    </div>
  );
}

function ImageUploader({
  existingImages,
  setExistingImages,
  uploads,
  setUploads
}: {
  existingImages: string[];
  setExistingImages: (images: string[]) => void;
  uploads: UploadImage[];
  setUploads: React.Dispatch<React.SetStateAction<UploadImage[]>>;
}) {
  const [dragging, setDragging] = useState(false);

  async function addFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
    const compressed = await Promise.all(files.map(compressImage));
    setUploads((current) => [
      ...current,
      ...compressed.map((file) => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file)
      }))
    ]);
  }

  function removeUpload(id: string) {
    setUploads((current) => {
      const target = current.find((upload) => upload.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return current.filter((upload) => upload.id !== id);
    });
  }

  return (
    <div className="space-y-3">
      <Label>Images</Label>
      <label
        className={cn(
          "flex min-h-36 cursor-pointer flex-col items-center justify-center border border-dashed border-outline-variant/40 bg-surface-container-low p-6 text-center transition-colors",
          dragging && "border-metallic-gold bg-secondary-container/30"
        )}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void addFiles(event.dataTransfer.files);
        }}
      >
        <ImagePlus className="mb-3 h-7 w-7 text-metallic-gold" />
        <span className="font-label-caps text-label-caps uppercase tracking-widest">Drag images or browse</span>
        <span className="mt-2 text-xs text-on-surface-variant">Compressed client-side before upload</span>
        <input className="sr-only" type="file" multiple accept="image/*" onChange={(event) => event.target.files && void addFiles(event.target.files)} />
      </label>
      <div className="grid grid-cols-3 gap-3">
        {existingImages.map((image) => (
          <Preview key={image} src={image} onRemove={() => setExistingImages(existingImages.filter((item) => item !== image))} />
        ))}
        {uploads.map((upload) => (
          <Preview key={upload.id} src={upload.preview} onRemove={() => removeUpload(upload.id)} />
        ))}
      </div>
    </div>
  );
}

function Preview({ src, onRemove }: { src: string; onRemove: () => void }) {
  return (
    <div className="relative aspect-square overflow-hidden bg-surface-variant">
      <Image src={src} alt="" fill sizes="160px" className="object-cover" />
      <button type="button" onClick={onRemove} className="absolute right-2 top-2 bg-charcoal-black/80 p-1 text-white backdrop-blur" aria-label="Remove image">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

async function compressImage(file: File): Promise<File> {
  if (file.size < 900_000) return file;

  try {
    const bitmap = await createImageBitmap(file);
    const maxSide = 1800;
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.82));
    if (!blob) return file;
    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.webp`, { type: "image/webp" });
  } catch {
    return file;
  }
}
