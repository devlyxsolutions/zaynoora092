import Link from "next/link";
import EventForm from "@/components/admin/EventForm";

export default function NewEventPage() {
  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <Link href="/dashboard/events" style={{ color: "#555", textDecoration: "none" }}>
          &larr; Back to Events
        </Link>
        <h1 style={{ marginTop: "0.75rem" }}>Add New Event &amp; Gallery</h1>
      </div>

      <div style={{ background: "white", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
        <EventForm />
      </div>
    </div>
  );
}
