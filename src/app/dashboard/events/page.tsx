import { prisma } from "@/lib/db";
import Link from "next/link";
import { deleteEvent, toggleEventVisibility } from "./actions";

export default async function DashboardEventsPage() {
  const events = await prisma.event.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { images: true } } },
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ margin: 0 }}>🎉 Events &amp; Photo Galleries</h1>
          <p style={{ color: "#666", margin: "0.35rem 0 0 0" }}>
            Create event-wise photo galleries that appear on the homepage and Events page.
          </p>
        </div>
        <Link
          href="/dashboard/events/new"
          style={{
            padding: "0.7rem 1.35rem",
            background: "var(--color-primary)",
            color: "white",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: 600,
          }}
        >
          + Add Event Gallery
        </Link>
      </div>

      {events.length === 0 ? (
        <div style={{ background: "white", padding: "4rem 2rem", borderRadius: "12px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>📸</div>
          <h3>No Events Yet</h3>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>Add your first event and upload its gallery photos.</p>
          <Link
            href="/dashboard/events/new"
            style={{ padding: "0.7rem 1.4rem", background: "var(--color-primary)", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: 600 }}
          >
            Create First Event
          </Link>
        </div>
      ) : (
        <div style={{ background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "2px solid #eee", textAlign: "left" }}>
                <th style={{ padding: "1rem" }}>Event</th>
                <th style={{ padding: "1rem" }}>Date &amp; Location</th>
                <th style={{ padding: "1rem" }}>Photos</th>
                <th style={{ padding: "1rem" }}>Status</th>
                <th style={{ padding: "1rem", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((ev) => (
                <tr key={ev.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                      {ev.coverImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={ev.coverImage}
                          alt={ev.title}
                          style={{ width: "54px", height: "54px", objectFit: "cover", borderRadius: "8px" }}
                        />
                      ) : (
                        <div style={{ width: "54px", height: "54px", borderRadius: "8px", background: "#f3efe2", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem" }}>
                          🎉
                        </div>
                      )}
                      <div>
                        <div style={{ fontWeight: 700, color: "#1f2937" }}>{ev.title}</div>
                        <div style={{ fontSize: "0.8rem", color: "#6b7280" }}>/{ev.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "1rem", fontSize: "0.88rem", color: "#4b5563" }}>
                    <div>{ev.eventDate ? new Date(ev.eventDate).toLocaleDateString() : "—"}</div>
                    <div style={{ color: "#6b7280" }}>{ev.location || ""}</div>
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <span style={{ background: "#eef6ee", color: "#1b4d1f", padding: "0.25rem 0.7rem", borderRadius: "999px", fontSize: "0.82rem", fontWeight: 700 }}>
                      {ev._count.images} photos
                    </span>
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <form action={toggleEventVisibility.bind(null, ev.id, !ev.isVisible)}>
                      <button
                        type="submit"
                        style={{
                          padding: "0.3rem 0.8rem",
                          borderRadius: "999px",
                          border: "none",
                          cursor: "pointer",
                          fontWeight: 600,
                          fontSize: "0.8rem",
                          background: ev.isVisible ? "#e8f5e9" : "#f3f4f6",
                          color: ev.isVisible ? "#1b5e20" : "#6b7280",
                        }}
                      >
                        {ev.isVisible ? "Visible" : "Hidden"}
                      </button>
                    </form>
                  </td>
                  <td style={{ padding: "1rem", textAlign: "right" }}>
                    <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                      <Link
                        href={`/dashboard/events/${ev.id}/edit`}
                        style={{ padding: "0.4rem 0.9rem", background: "#f3f4f6", borderRadius: "6px", textDecoration: "none", color: "#1f2937", fontWeight: 600, fontSize: "0.85rem" }}
                      >
                        Edit
                      </Link>
                      <form action={deleteEvent.bind(null, ev.id)}>
                        <button
                          type="submit"
                          style={{ padding: "0.4rem 0.9rem", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "6px", color: "#dc2626", fontWeight: 600, fontSize: "0.85rem", cursor: "pointer" }}
                        >
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
