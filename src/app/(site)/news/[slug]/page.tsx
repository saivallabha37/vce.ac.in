import { notFound } from "next/navigation";
import { notices } from "@/seed/vce-data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notices.map((notice) => ({ slug: notice.slug }));
}

export default async function NewsDetailPage({ params }: Params) {
  const { slug } = await params;
  const notice = notices.find((item) => item.slug === slug);
  if (!notice) notFound();
  return (
    <article className="container max-w-3xl py-14">
      <p className="text-sm font-semibold uppercase text-primary">{notice.category}</p>
      <h1 className="mt-2 text-4xl font-bold">{notice.title}</h1>
      <time className="mt-4 block text-sm text-muted-foreground" dateTime={notice.date}>
        {notice.date}
      </time>
      <p className="mt-8 text-lg leading-8 text-muted-foreground">{notice.summary}</p>
    </article>
  );
}
