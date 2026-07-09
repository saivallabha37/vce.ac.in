import { ContentCard } from "@/components/cards/content-card";
import { notices } from "@/seed/vce-data";

export default function NewsPage() {
  return (
    <section className="container py-14">
      <p className="text-sm font-semibold uppercase text-primary">News & Notices</p>
      <h1 className="mt-2 text-4xl font-bold">Latest updates</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {notices.map((notice) => (
          <ContentCard key={notice.id} item={notice} basePath="/news" />
        ))}
      </div>
    </section>
  );
}
