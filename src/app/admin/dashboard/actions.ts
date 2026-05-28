"use server";

import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { createServerSupabase, createServiceSupabase } from "@/lib/supabase/server";
import { propertySchema } from "@/lib/validation/property";
import type { Property } from "@/lib/types";

const TABLE = "properties";

type ActionResult = {
  ok: boolean;
  message: string;
};

async function assertAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) throw new Error("ADMIN_EMAIL is not configured.");

  const supabase = await createServerSupabase();
  const {
    data: { user },
    error
  } = await supabase.auth.getUser();

  if (error || user?.email?.toLowerCase() !== adminEmail.toLowerCase()) {
    throw new Error("Unauthorized.");
  }
}

export async function createPropertyAction(formData: FormData): Promise<ActionResult> {
  try {
    await assertAdmin();
    const parsed = propertySchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return { ok: false, message: parsed.error.errors[0]?.message || "Invalid property data." };

    const imageUrls = await uploadImages(formData.getAll("images"));
    const supabase = createServiceSupabase();

    const { error } = await supabase.from(TABLE).insert({
      ...parsed.data,
      images: [...parsed.data.existing_images, ...imageUrls]
    });

    if (error) throw error;
    revalidatePath("/");
    revalidatePath("/admin/dashboard");
    return { ok: true, message: "Property created." };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "Unable to create property." };
  }
}

export async function updatePropertyAction(id: string, formData: FormData): Promise<ActionResult> {
  try {
    await assertAdmin();
    const parsed = propertySchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) return { ok: false, message: parsed.error.errors[0]?.message || "Invalid property data." };

    const supabase = createServiceSupabase();
    const { data: current, error: currentError } = await supabase.from(TABLE).select("images").eq("id", id).single();
    if (currentError) throw currentError;

    const imageUrls = await uploadImages(formData.getAll("images"));
    const nextImages = [...parsed.data.existing_images, ...imageUrls];
    await removeImages(((current as Pick<Property, "images">).images || []).filter((image) => !nextImages.includes(image)));

    const { error } = await supabase
      .from(TABLE)
      .update({
        ...parsed.data,
        images: nextImages
      })
      .eq("id", id);

    if (error) throw error;
    revalidatePath("/");
    revalidatePath(`/property/${id}`);
    revalidatePath("/admin/dashboard");
    return { ok: true, message: "Property updated." };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "Unable to update property." };
  }
}

export async function deletePropertyAction(id: string): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createServiceSupabase();
    const { data: current, error: currentError } = await supabase.from(TABLE).select("images").eq("id", id).single();
    if (currentError) throw currentError;

    await removeImages(((current as Pick<Property, "images">).images || []));
    const { error } = await supabase.from(TABLE).delete().eq("id", id);
    if (error) throw error;

    revalidatePath("/");
    revalidatePath("/admin/dashboard");
    return { ok: true, message: "Property deleted." };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : "Unable to delete property." };
  }
}

async function uploadImages(values: FormDataEntryValue[]) {
  const files = values.filter((value): value is File => value instanceof File && value.size > 0);
  if (!files.length) return [];

  const supabase = createServiceSupabase();
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "property-images";
  const urls: string[] = [];

  for (const file of files) {
    const extension = file.name.split(".").pop() || "webp";
    const path = `${new Date().getFullYear()}/${randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file, {
      cacheControl: "31536000",
      contentType: file.type || "image/webp",
      upsert: false
    });

    if (error) throw error;
    const { data } = supabase.storage.from(bucket).getPublicUrl(path, {
      transform: { width: 1800, quality: 82 }
    });
    urls.push(data.publicUrl);
  }

  return urls;
}

async function removeImages(urls: string[]) {
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "property-images";
  const paths = urls.map((url) => publicUrlToPath(url, bucket)).filter(Boolean) as string[];
  if (!paths.length) return;
  const supabase = createServiceSupabase();
  await supabase.storage.from(bucket).remove(paths);
}

function publicUrlToPath(url: string, bucket: string) {
  try {
    const { pathname } = new URL(url);
    const marker = `/object/public/${bucket}/`;
    const index = pathname.indexOf(marker);
    return index >= 0 ? decodeURIComponent(pathname.slice(index + marker.length)) : null;
  } catch {
    return null;
  }
}
