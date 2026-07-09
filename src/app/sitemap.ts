import type { MetadataRoute } from "next";
import { departments, events, notices } from "@/seed/vce-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const staticRoutes = ["", "/about", "/departments", "/news", "/events", "/search"];
  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}${route}`, lastModified: new Date() })),
    ...departments.map((item) => ({ url: `${siteUrl}/departments/${item.slug}`, lastModified: new Date() })),
    ...notices.map((item) => ({ url: `${siteUrl}/news/${item.slug}`, lastModified: new Date(item.date) })),
    ...events.map((item) => ({ url: `${siteUrl}/events/${item.slug}`, lastModified: new Date(item.date) }))
  ];
}
