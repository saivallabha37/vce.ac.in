import { NextResponse } from "next/server";
import { departments, events, notices } from "@/seed/vce-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").toLowerCase();
  const category = searchParams.get("category") ?? "all";
  const records = [
    ...departments.map((item) => ({ type: "department", title: item.name, summary: item.description, href: `/departments/${item.slug}` })),
    ...notices.map((item) => ({ type: "notice", title: item.title, summary: item.summary, href: `/news/${item.slug}` })),
    ...events.map((item) => ({ type: "event", title: item.title, summary: item.summary, href: `/events/${item.slug}` }))
  ];
  const results = records.filter((item) => {
    const matchesCategory = category === "all" || item.type === category;
    return matchesCategory && `${item.title} ${item.summary}`.toLowerCase().includes(q);
  });
  return NextResponse.json({ results });
}
