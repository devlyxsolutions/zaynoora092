import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import EventForm from "@/components/admin/EventForm";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!event) {
    notFound();
  }

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <Link href="/dashboard/events" style={{ color: "#555", textDecoration: "none" }}>
          &larr; Back to Events
        </Link>
        <h1 style={{ marginTop: "0.75rem" }}>Edit Event &amp; Gallery</h1>
      </div>

      <div style={{ background: "white", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
        <EventForm initialData={event} />
      </div>
    </div>
  );
}
