"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { departments, events, notices } from "@/seed/vce-data";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const results = useMemo(() => {
    const all = [
      ...departments.map((item) => ({
        title: item.name,
        summary: item.description,
        category: "Department",
        href: `/departments/${item.slug}`
      })),
      ...notices.map((item) => ({
        title: item.title,
        summary: item.summary,
        category: "Notice",
        href: `/news/${item.slug}`
      })),
      ...events.map((item) => ({
        title: item.title,
        summary: item.summary,
        category: "Event",
        href: `/events/${item.slug}`
      }))
    ];
    return all.filter((item) => {
      const matchesCategory = category === "all" || item.category.toLowerCase() === category;
      const haystack = `${item.title} ${item.summary} ${item.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [category, query]);

  return (
    <div className="rounded-lg border bg-white p-5 shadow-soft">
      <div className="grid gap-3 md:grid-cols-[1fr_220px]">
        <label className="relative">
          <span className="sr-only">Search website</span>
          <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search faculty, events, news, departments, notices, downloads..."
            className="h-11 w-full rounded-md border bg-white pl-10 pr-3 text-sm"
          />
        </label>
        <label>
          <span className="sr-only">Filter category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-11 w-full rounded-md border bg-white px-3 text-sm"
          >
            <option value="all">All content</option>
            <option value="department">Departments</option>
            <option value="notice">Notices</option>
            <option value="event">Events</option>
          </select>
        </label>
      </div>
      <div className="mt-5 space-y-3" aria-live="polite">
        {results.map((item) => (
          <Link key={item.href} href={item.href} className="block rounded-md border p-4 hover:bg-muted">
            <span className="text-xs font-semibold uppercase text-primary">{item.category}</span>
            <h2 className="mt-1 font-semibold">{item.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{item.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
