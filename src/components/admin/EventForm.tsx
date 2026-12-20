"use client";

import { useState } from "react";
import Link from "next/link";
import ImageUploadInput from "@/components/admin/ImageUploadInput";
import { createEvent, updateEvent } from "@/app/dashboard/events/actions";

interface GalleryItem {
  url: string;
  caption: string;
}

interface EventInitialData {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  location: string | null;
  eventDate: Date | string | null;
  coverImage: string | null;
  isVisible: boolean;
  images: { id: string; url: string; caption: string | null }[];
}

function toSlug(val: string) {
  return val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function formatDateInput(d: Date | string | null | undefined): string {
  if (!d) return "";
  const dateObj = typeof d === "string" ? new Date(d) : d;
  if (Number.isNaN(dateObj.getTime())) return "";
  return dateObj.toISOString().split("T")[0];
}

export default function EventForm({ initialData }: { initialData?: EventInitialData }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initialData));
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || "");
  const [gallery, setGallery] = useState<GalleryItem[]>(
    initialData?.images.map((img) => ({
      url: img.url,
      caption: img.caption || "",
    })) || []
  );
  const [uploadingMulti, setUploadingMulti] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugEdited) {
      setSlug(toSlug(val));
    }
  };

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingMulti(true);
    setError(null);

    try {
      const uploadedItems: GalleryItem[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        if (!res.ok) throw new Error(`Failed to upload ${file.name}`);
        const data = await res.json();
        uploadedItems.push({ url: data.url, caption: "" });
      }
      setGallery((prev) => [...prev, ...uploadedItems]);
      if (!coverImage && uploadedItems.length > 0) {
        setCoverImage(uploadedItems[0].url);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingMulti(false);
      e.target.value = "";
    }
  };

  const addEmptyImage = () => {
    setGallery((prev) => [...prev, { url: "", caption: "" }]);
  };

  const updateGalleryItem = (index: number, field: keyof GalleryItem, value: string) => {
    setGallery((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  };

  const removeGalleryItem = (index: number) => {
    setGallery((prev) => prev.filter((_, i) => i !== index));
  };

  const moveGalleryItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= gallery.length) return;
    setGallery((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const action = initialData ? updateEvent.bind(null, initialData.id) : createEvent;

  return (
    <form
      action={async (formData) => {
        setSubmitting(true);
        setError(null);
        try {
          await action(formData);
        } catch (err: unknown) {
          const e = err as { message?: string; digest?: string };
          if (e?.message === "NEXT_REDIRECT" || e?.digest?.startsWith("NEXT_REDIRECT")) {
            throw err;
          }
          setError(e?.message || "Failed to save event");
          setSubmitting(false);
        }
      }}
      style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "900px" }}
    >
      <input type="hidden" name="galleryImages" value={JSON.stringify(gallery)} />

      {error && (
        <div style={{ padding: "1rem", background: "#ffebee", color: "#c62828", borderRadius: "8px" }}>
          {error}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <label htmlFor="title" style={{ fontWeight: 600 }}>Event Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            required
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g. Lahore Organic Wellness Expo 2026"
            style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "8px" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <label htmlFor="slug" style={{ fontWeight: 600 }}>URL Slug</label>
          <input
            id="slug"
            name="slug"
            type="text"
            value={slug}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value);
            }}
            placeholder="lahore-organic-expo-2026"
            style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "8px" }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <label htmlFor="eventDate" style={{ fontWeight: 600 }}>Event Date</label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            defaultValue={formatDateInput(initialData?.eventDate)}
            style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "8px" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
          <label htmlFor="location" style={{ fontWeight: 600 }}>Location</label>
          <input
            id="location"
            name="location"
            type="text"
            defaultValue={initialData?.location || ""}
            placeholder="e.g. Expo Centre, Lahore"
            style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "8px" }}
          />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        <label htmlFor="description" style={{ fontWeight: 600 }}>Event Description</label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={initialData?.description || ""}
          placeholder="Highlights from this event, tasting sessions, or harvest celebration..."
          style={{ padding: "0.75rem", border: "1px solid #ddd", borderRadius: "8px", resize: "vertical" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        <label style={{ fontWeight: 600 }}>Event Cover Image</label>
        <ImageUploadInput
          name="coverImage"
          value={coverImage}
          onChange={setCoverImage}
          placeholder="https://... (defaults to first gallery photo)"
        />
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer" }}>
        <input
          type="checkbox"
          name="isVisible"
          value="true"
          defaultChecked={initialData ? initialData.isVisible : true}
          style={{ width: "1.1rem", height: "1.1rem" }}
        />
        <span style={{ fontWeight: 600 }}>Visible on Storefront Events Gallery</span>
      </label>

      {/* Event-wise Gallery Manager */}
      <div style={{ border: "1px solid #e5e7eb", borderRadius: "12px", padding: "1.5rem", background: "#fafafa" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <h2 style={{ fontSize: "1.15rem", margin: 0 }}>Event Photo Gallery ({gallery.length} photos)</h2>
            <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.85rem", color: "#666" }}>
              Upload multiple images for this event or paste image URLs with optional captions.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.65rem" }}>
            <label
              style={{
                padding: "0.6rem 1.1rem",
                background: "var(--color-primary)",
                color: "white",
                borderRadius: "8px",
                cursor: uploadingMulti ? "wait" : "pointer",
                fontWeight: 600,
                fontSize: "0.88rem",
              }}
            >
              {uploadingMulti ? "Uploading..." : "📷 Upload Multiple Photos"}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleMultiUpload}
                disabled={uploadingMulti}
                style={{ display: "none" }}
              />
            </label>
            <button
              type="button"
              onClick={addEmptyImage}
              style={{
                padding: "0.6rem 1rem",
                background: "white",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "0.88rem",
              }}
            >
              + Add Image URL
            </button>
          </div>
        </div>

        {gallery.length === 0 ? (
          <p style={{ textAlign: "center", color: "#888", padding: "2rem 0", margin: 0 }}>
            No photos added to this event yet. Use &quot;Upload Multiple Photos&quot; above.
          </p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1rem" }}>
            {gallery.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "10px",
                  padding: "0.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                {item.url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.url}
                    alt={item.caption || `Event photo ${idx + 1}`}
                    style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px", background: "#f3f4f6" }}
                  />
                ) : (
                  <div style={{ width: "100%", height: "150px", borderRadius: "6px", background: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af" }}>
                    Paste Image URL
                  </div>
                )}

                <input
                  type="text"
                  value={item.url}
                  onChange={(e) => updateGalleryItem(idx, "url", e.target.value)}
                  placeholder="https://... image URL"
                  style={{ padding: "0.45rem 0.6rem", border: "1px solid #ddd", borderRadius: "6px", fontSize: "0.82rem" }}
                />

                <input
                  type="text"
                  value={item.caption}
                  onChange={(e) => updateGalleryItem(idx, "caption", e.target.value)}
                  placeholder="Photo caption (optional)"
                  style={{ padding: "0.45rem 0.6rem", border: "1px solid #ddd", borderRadius: "6px", fontSize: "0.82rem" }}
                />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "0.25rem" }}>
                  <div style={{ display: "flex", gap: "0.35rem" }}>
                    <button
                      type="button"
                      onClick={() => moveGalleryItem(idx, -1)}
                      disabled={idx === 0}
                      style={{ padding: "0.25rem 0.55rem", border: "1px solid #ddd", borderRadius: "4px", background: "#f9fafb", cursor: idx === 0 ? "not-allowed" : "pointer" }}
                      title="Move earlier"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => moveGalleryItem(idx, 1)}
                      disabled={idx === gallery.length - 1}
                      style={{ padding: "0.25rem 0.55rem", border: "1px solid #ddd", borderRadius: "4px", background: "#f9fafb", cursor: idx === gallery.length - 1 ? "not-allowed" : "pointer" }}
                      title="Move later"
                    >
                      →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeGalleryItem(idx)}
                    style={{ padding: "0.25rem 0.6rem", border: "1px solid #fecaca", borderRadius: "4px", background: "#fef2f2", color: "#dc2626", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer" }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
        <Link
          href="/dashboard/events"
          style={{ padding: "0.75rem 1.5rem", border: "1px solid #ddd", borderRadius: "8px", textDecoration: "none", color: "#444", fontWeight: 600 }}
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting || uploadingMulti}
          style={{
            padding: "0.75rem 1.75rem",
            background: "var(--color-primary)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: 700,
            cursor: submitting ? "wait" : "pointer",
          }}
        >
          {submitting ? "Saving..." : initialData ? "Update Event Gallery" : "Create Event Gallery"}
        </button>
      </div>
    </form>
  );
}
