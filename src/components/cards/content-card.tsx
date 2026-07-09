import Link from "next/link";
import type { ContentItem } from "@/types/content";

export function ContentCard({ item, basePath }: { item: ContentItem; basePath: string }) {
  return (
    <article className="rounded-lg border bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="rounded-md bg-secondary/20 px-2 py-1 font-medium text-primary">
          {item.category}
        </span>
        <time dateTime={item.date} className="text-muted-foreground">
          {new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(
            new Date(item.date)
          )}
        </time>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-primary">
        <Link href={`${basePath}/${item.slug}`}>{item.title}</Link>
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.summary}</p>
    </article>
  );
}
