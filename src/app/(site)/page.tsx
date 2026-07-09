import Link from "next/link";
import { Building2, CalendarDays, GraduationCap, Users } from "lucide-react";
import { ContentCard } from "@/components/cards/content-card";
import { GalleryPreview } from "@/components/gallery/gallery-preview";
import { HomeHero } from "@/components/hero/home-hero";
import { departments, events, notices, recruiters, stats } from "@/seed/vce-data";

const quickLinks = [
  { label: "Admissions", href: "/admissions", icon: GraduationCap },
  { label: "Placements", href: "/placements", icon: Users },
  { label: "Academics", href: "/academics", icon: CalendarDays },
  { label: "Departments", href: "/departments", icon: Building2 }
];

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section id="announcements" className="container grid gap-6 py-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase text-primary">Announcements</p>
          <h2 className="mt-2 text-3xl font-bold">Latest notices and admission updates</h2>
          <p className="mt-3 text-muted-foreground">
            CMS-managed announcements can be scheduled, categorized and highlighted for students,
            parents and applicants.
          </p>
        </div>
        <div className="grid gap-4">
          {notices.map((notice) => (
            <ContentCard key={notice.id} item={notice} basePath="/news" />
          ))}
        </div>
      </section>
      <section id="quick-links" className="bg-muted py-14">
        <div className="container grid gap-4 md:grid-cols-4">
          {quickLinks.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg border bg-white p-5 hover:shadow-soft">
              <item.icon className="h-7 w-7 text-primary" />
              <span className="mt-4 block text-lg font-semibold">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>
      <section id="stats" className="container py-16">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border p-5">
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="mt-1 font-semibold">{stat.label}</div>
              <p className="mt-2 text-sm text-muted-foreground">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="departments" className="container py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase text-primary">Departments</p>
            <h2 className="mt-2 text-3xl font-bold">Featured academic departments</h2>
          </div>
          <Link href="/departments" className="font-semibold text-primary">
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {departments.slice(0, 6).map((department) => (
            <Link
              key={department.id}
              href={`/departments/${department.slug}`}
              className="rounded-lg border p-5 hover:bg-muted"
            >
              <h3 className="font-semibold text-primary">{department.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{department.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section id="events" className="bg-muted py-16">
        <div className="container grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase text-primary">Upcoming Events</p>
            <div className="mt-6 grid gap-4">
              {events.map((event) => (
                <ContentCard key={event.id} item={event} basePath="/events" />
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-primary p-8 text-primary-foreground">
            <p className="text-sm font-semibold uppercase text-secondary">Placement Highlights</p>
            <h2 className="mt-3 text-3xl font-bold">Industry-ready graduates and active recruiter engagement</h2>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {recruiters.map((recruiter) => (
                <div key={recruiter} className="rounded-md bg-white/10 p-3 text-sm font-semibold">
                  {recruiter}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <GalleryPreview />
      <section id="placements" className="container rounded-lg bg-secondary p-8 text-secondary-foreground md:p-12">
        <h2 className="text-3xl font-bold">Admissions, academics, placements and campus updates in one place.</h2>
        <p className="mt-3 max-w-3xl">
          The CMS gives non-technical staff structured publishing workflows while the public site
          stays fast, searchable and accessible.
        </p>
      </section>
    </>
  );
}
