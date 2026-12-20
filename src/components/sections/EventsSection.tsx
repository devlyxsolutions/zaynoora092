import Link from "next/link";
import { prisma } from "@/lib/db";
import EventsGalleryClient, { type EventGalleryItem } from "./EventsGalleryClient";
import styles from "./EventsSection.module.css";

export default async function EventsSection() {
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

  if (events.length === 0) {
    return null;
  }

  return (
    <section className={styles.section} id="events">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.subtitle}>Events &amp; Exhibitions</span>
            <h2 className={styles.title}>Our Events Gallery</h2>
          </div>
          <Link href="/events" className={styles.viewAll}>
            Full Events Gallery <span>→</span>
          </Link>
        </div>

        <EventsGalleryClient events={events} maxEventsInAllView={3} />
      </div>
    </section>
  );
}
