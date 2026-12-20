"use client";

import { useState, useEffect, useCallback } from "react";
import styles from "./EventsSection.module.css";

export interface EventPhotoItem {
  id: string;
  url: string;
  caption: string | null;
}

export interface EventGalleryItem {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  location: string | null;
  eventDate: string | null;
  coverImage: string | null;
  images: EventPhotoItem[];
}

interface LightboxPhoto {
  url: string;
  caption: string | null;
  eventTitle: string;
}

export default function EventsGalleryClient({
  events,
  maxEventsInAllView,
}: {
  events: EventGalleryItem[];
  maxEventsInAllView?: number;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxPhotos, setLightboxPhotos] = useState<LightboxPhoto[]>([]);

  const visibleEvents =
    selectedSlug === "all"
      ? maxEventsInAllView
        ? events.slice(0, maxEventsInAllView)
        : events
      : events.filter((ev) => ev.slug === selectedSlug);

  const selectedEventObj =
    selectedSlug === "all" ? null : events.find((ev) => ev.slug === selectedSlug) || null;

  const openLightbox = (photos: LightboxPhoto[], idx: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
    );
  }, [lightboxPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % lightboxPhotos.length
    );
  }, [lightboxPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  if (events.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p style={{ margin: 0 }}>No event galleries published yet. Check back soon!</p>
      </div>
    );
  }

  const totalPhotoCount = events.reduce((sum, ev) => sum + ev.images.length, 0);

  return (
    <div>
      {/* Event Filter Tabs */}
      <div className={styles.tabsWrapper} role="tablist" aria-label="Filter gallery by event">
        <button
          type="button"
          role="tab"
          aria-selected={selectedSlug === "all"}
          onClick={() => setSelectedSlug("all")}
          className={`${styles.tabBtn} ${selectedSlug === "all" ? styles.tabActive : ""}`}
        >
          <span>All Events</span>
          <span className={styles.tabCount}>{totalPhotoCount}</span>
        </button>

        {events.map((ev) => (
          <button
            key={ev.id}
            type="button"
            role="tab"
            aria-selected={selectedSlug === ev.slug}
            onClick={() => setSelectedSlug(ev.slug)}
            className={`${styles.tabBtn} ${selectedSlug === ev.slug ? styles.tabActive : ""}`}
          >
            <span>{ev.title}</span>
            <span className={styles.tabCount}>{ev.images.length}</span>
          </button>
        ))}
      </div>

      {/* Selected Event Banner */}
      {selectedEventObj && (
        <div className={styles.eventBanner}>
          <div>
            <h3 className={styles.eventTitle}>{selectedEventObj.title}</h3>
            {selectedEventObj.description && (
              <p className={styles.eventDesc}>{selectedEventObj.description}</p>
            )}
          </div>
          <div className={styles.eventMeta}>
            {selectedEventObj.eventDate && (
              <span className={styles.metaBadge}>
                📅 {new Date(selectedEventObj.eventDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            )}
            {selectedEventObj.location && (
              <span className={styles.metaBadge}>📍 {selectedEventObj.location}</span>
            )}
          </div>
        </div>
      )}

      {/* Event-Wise Photo Galleries */}
      <div className={styles.groupsStack}>
        {visibleEvents.map((ev) => {
          const eventPhotos: LightboxPhoto[] = ev.images.map((img) => ({
            url: img.url,
            caption: img.caption,
            eventTitle: ev.title,
          }));

          return (
            <div key={ev.id}>
              {selectedSlug === "all" && (
                <div className={styles.groupHeader}>
                  <h3 className={styles.groupTitle}>{ev.title}</h3>
                  <span className={styles.groupMeta}>
                    {[
                      ev.eventDate
                        ? new Date(ev.eventDate).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : null,
                      ev.location,
                      `${ev.images.length} photos`,
                    ]
                      .filter(Boolean)
                      .join(" • ")}
                  </span>
                </div>
              )}

              {ev.images.length === 0 ? (
                <p style={{ color: "#666", margin: 0 }}>No photos in this event yet.</p>
              ) : (
                <div className={styles.galleryGrid}>
                  {ev.images.map((img, idx) => (
                    <button
                      key={img.id}
                      type="button"
                      className={styles.photoCard}
                      onClick={() => openLightbox(eventPhotos, idx)}
                      aria-label={`View ${img.caption || ev.title} photo`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.caption || ev.title}
                        className={styles.photoImg}
                        loading="lazy"
                      />
                      <div className={styles.photoOverlay}>
                        <span className={styles.photoEventTag}>{ev.title}</span>
                        <p className={styles.photoCaption}>
                          {img.caption || "View Photo"}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && lightboxPhotos[lightboxIndex] && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={closeLightbox}
            aria-label="Close gallery viewer"
          >
            &times;
          </button>

          {lightboxPhotos.length > 1 && (
            <button
              type="button"
              className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
            >
              ‹
            </button>
          )}

          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxPhotos[lightboxIndex].url}
              alt={lightboxPhotos[lightboxIndex].caption || lightboxPhotos[lightboxIndex].eventTitle}
              className={styles.lightboxImg}
            />
            <div className={styles.lightboxCaption}>
              <strong>{lightboxPhotos[lightboxIndex].eventTitle}</strong>
              {lightboxPhotos[lightboxIndex].caption && (
                <span>{lightboxPhotos[lightboxIndex].caption}</span>
              )}
            </div>
          </div>

          {lightboxPhotos.length > 1 && (
            <button
              type="button"
              className={`${styles.lightboxNav} ${styles.lightboxNext}`}
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              ›
            </button>
          )}
        </div>
      )}
    </div>
  );
}
