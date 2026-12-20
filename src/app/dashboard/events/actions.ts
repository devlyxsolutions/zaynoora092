"use server";

import { prisma } from "@/lib/db";
import { requireRole, MANAGER_ROLES } from "@/lib/auth-guard";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

interface GalleryImageInput {
  url: string;
  caption?: string;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseGalleryImages(raw: FormDataEntryValue | null): GalleryImageInput[] {
  if (typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw) as GalleryImageInput[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => ({
        url: typeof item.url === "string" ? item.url.trim() : "",
        caption: typeof item.caption === "string" ? item.caption.trim() : "",
      }))
      .filter((item) => item.url.length > 0);
  } catch {
    return [];
  }
}

export async function createEvent(formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const title = (formData.get("title") as string)?.trim();
  const rawSlug = (formData.get("slug") as string)?.trim();
  const description = (formData.get("description") as string)?.trim() || null;
  const location = (formData.get("location") as string)?.trim() || null;
  const eventDateStr = (formData.get("eventDate") as string)?.trim();
  const isVisible = formData.get("isVisible") === "true";
  const galleryImages = parseGalleryImages(formData.get("galleryImages"));

  let coverImage = (formData.get("coverImage") as string)?.trim() || null;
  if (!coverImage && galleryImages.length > 0) {
    coverImage = galleryImages[0].url;
  }

  if (!title) {
    throw new Error("Event title is required.");
  }

  const baseSlug = slugify(rawSlug || title) || `event-${Date.now()}`;
  const existing = await prisma.event.findUnique({ where: { slug: baseSlug } });
  const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  const count = await prisma.event.count();

  await prisma.event.create({
    data: {
      title,
      slug,
      description,
      location,
      eventDate: eventDateStr ? new Date(eventDateStr) : null,
      coverImage,
      isVisible,
      sortOrder: count,
      images: {
        create: galleryImages.map((img, idx) => ({
          url: img.url,
          caption: img.caption || null,
          sortOrder: idx,
        })),
      },
    },
  });

  revalidatePath("/dashboard/events");
  revalidatePath("/events");
  revalidatePath("/");
  redirect("/dashboard/events");
}

export async function updateEvent(id: string, formData: FormData) {
  await requireRole(MANAGER_ROLES);

  const title = (formData.get("title") as string)?.trim();
  const rawSlug = (formData.get("slug") as string)?.trim();
  const description = (formData.get("description") as string)?.trim() || null;
  const location = (formData.get("location") as string)?.trim() || null;
  const eventDateStr = (formData.get("eventDate") as string)?.trim();
  const isVisible = formData.get("isVisible") === "true";
  const galleryImages = parseGalleryImages(formData.get("galleryImages"));

  let coverImage = (formData.get("coverImage") as string)?.trim() || null;
  if (!coverImage && galleryImages.length > 0) {
    coverImage = galleryImages[0].url;
  }

  if (!title) {
    throw new Error("Event title is required.");
  }

  const baseSlug = slugify(rawSlug || title) || `event-${Date.now()}`;
  const existing = await prisma.event.findUnique({ where: { slug: baseSlug } });
  const slug = existing && existing.id !== id ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

  await prisma.eventImage.deleteMany({ where: { eventId: id } });

  await prisma.event.update({
    where: { id },
    data: {
      title,
      slug,
      description,
      location,
      eventDate: eventDateStr ? new Date(eventDateStr) : null,
      coverImage,
      isVisible,
      images: {
        create: galleryImages.map((img, idx) => ({
          url: img.url,
          caption: img.caption || null,
          sortOrder: idx,
        })),
      },
    },
  });

  revalidatePath("/dashboard/events");
  revalidatePath("/events");
  revalidatePath("/");
  redirect("/dashboard/events");
}

export async function deleteEvent(id: string) {
  await requireRole(MANAGER_ROLES);

  await prisma.event.delete({ where: { id } });
  revalidatePath("/dashboard/events");
  revalidatePath("/events");
  revalidatePath("/");
}

export async function toggleEventVisibility(id: string, isVisible: boolean) {
  await requireRole(MANAGER_ROLES);

  await prisma.event.update({
    where: { id },
    data: { isVisible },
  });

  revalidatePath("/dashboard/events");
  revalidatePath("/events");
  revalidatePath("/");
}
