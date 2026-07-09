import { ContentCard } from "@/components/cards/content-card";
import { events } from "@/seed/vce-data";

export default function EventsPage() {
  return (
    <section className="container py-14">
      <p className="text-sm font-semibold uppercase text-primary">Events</p>
      <h1 className="mt-2 text-4xl font-bold">Upcoming events</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {events.map((event) => (
          <ContentCard key={event.id} item={event} basePath="/events" />
        ))}
      </div>
    </section>
  );
}
