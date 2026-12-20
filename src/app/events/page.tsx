import Image from "next/image";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import EventsGalleryClient, { type EventGalleryItem } from "@/components/sections/EventsGalleryClient";
import styles from "@/components/sections/EventsSection.module.css";

export const metadata: Metadata = {
  title: "Events & Photo Galleries | Zaynoora Olive",
  description: "Explore Zaynoora Olive harvest festivals, organic expos, tasting sessions, and event-wise photo galleries.",
};

export default async function EventsPage() {
  const dbEvents = await prisma.event.findMany({
    where: { isVisible: true },
    orderBy: [{ sortOrder: "asc" }, { eventDate: "desc" }, { createdAt: "desc" }],
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  const events: EventGalleryItem[] = dbEvents.map((ev) => ({
    id: ev.id,
    title: ev.title,
    slug: ev.slug,
    description: ev.description,
    location: ev.location,
    eventDate: ev.eventDate ? ev.eventDate.toISOString() : null,
    coverImage: ev.coverImage,
    images: ev.images.map((img) => ({
      id: img.id,
      url: img.url,
      caption: img.caption,
    })),
  }));

  return (
    <>
      <div className={styles.pageHeader}>
        <Image
          src="/images/olive-grove-bg.jpg"
          alt="Zaynoora Olive Events Gallery"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
        <div className={styles.pageHeaderOverlay} />
        <div className={styles.pageHeaderContent}>
          <h1 className={styles.pageHeaderTitle}>Events &amp; Galleries</h1>
          <p className={styles.pageHeaderSubtitle}>
            Browse highlights from our olive harvest gatherings, organic wellness expos, and tasting events.
          </p>
        </div>
      </div>

      <section className={styles.section} style={{ paddingTop: "3.5rem" }}>
        <div className={styles.container}>
          <EventsGalleryClient events={events} />
        </div>
      </section>
    </>
  );
}
