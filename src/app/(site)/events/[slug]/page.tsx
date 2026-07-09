import { notFound } from "next/navigation";
import { events } from "@/seed/vce-data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export default async function EventDetailPage({ params }: Params) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) notFound();
  return (
    <article className="container max-w-3xl py-14">
      <p className="text-sm font-semibold uppercase text-primary">{event.category}</p>
      <h1 className="mt-2 text-4xl font-bold">{event.title}</h1>
      <time className="mt-4 block text-sm text-muted-foreground" dateTime={event.date}>
        {event.date}
      </time>
      <p className="mt-8 text-lg leading-8 text-muted-foreground">{event.summary}</p>
    </article>
  );
}
