// Ana sayfa: tarihe göre sıralı etkinlik kartları.
import Link from "next/link";
import { connection } from "next/server";
import { formatDate } from "@/lib/format";
import { listEvents } from "@/lib/services";

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <section className="hero">
        <h1>Etkinlikler</h1>
        <p>Yeni insanlarla tanış, yerini ayır ve eğlenceye katıl!</p>
      </section>
      {events.length === 0 ? (
        <p className="empty-state muted">Henüz etkinlik yok.</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => {
            const percent = Math.min(
              100,
              Math.round((event.registeredCount / event.capacity) * 100),
            );
            return (
              <article key={event.id} className="event-card">
                <span className="chip">{formatDate(event.date)}</span>
                <h2>
                  <Link href={`/events/${event.id}`}>{event.title}</Link>
                </h2>
                <p className="event-meta">📍 {event.location}</p>
                <div className="capacity-label">
                  <span>Kayıtlı / Kontenjan</span>
                  <span>
                    {event.registeredCount} / {event.capacity}
                  </span>
                </div>
                <div className="progress" aria-hidden="true">
                  <div
                    className="progress-bar"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
