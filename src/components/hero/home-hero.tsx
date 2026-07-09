import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap } from "lucide-react";
import { siteConfig } from "@/lib/constants/site";

const heroImage = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80";

export function HomeHero() {
  return (
    <section id="home" className="relative isolate overflow-hidden text-primary-foreground">
      <Image
        src={heroImage}
        alt="Students collaborating in a campus setting"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(13,20,35,0.9)_0%,rgba(122,16,35,0.82)_48%,rgba(122,16,35,0.35)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(20,184,166,0.24),transparent_25%)]" />
      <div className="absolute -left-16 top-12 h-48 w-48 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative container grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md shadow-lg shadow-black/10">
            <GraduationCap className="h-4 w-4 text-accent" />
            Autonomous | NAAC A++ | NBA Accredited UG Programmes
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight drop-shadow-[0_6px_20px_rgba(0,0,0,0.28)] md:text-6xl">
            Vasavi College of Engineering
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/88 md:text-xl">
            {siteConfig.tagline}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 font-semibold text-secondary-foreground shadow-lg shadow-black/15 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Admissions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/departments"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-3.5 font-semibold backdrop-blur-md transition-colors duration-200 hover:bg-white/14"
            >
              View Departments
            </Link>
          </div>
        </div>
        <div className="lg:justify-self-end">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/12 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-white/80 to-secondary" />
            <div className="flex items-start gap-5">
              <div className="rounded-2xl bg-white/90 p-3 shadow-lg shadow-black/15">
                <Image
                  src="/brand/vce-logo.png"
                  alt="Vasavi College of Engineering logo"
                  width={120}
                  height={120}
                  className="h-24 w-24 rounded-full object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">
                  College Snapshot
                </p>
                <p className="mt-3 text-2xl font-semibold leading-9 text-white">
                  A reputed engineering institution in Telangana, affiliated to Osmania University
                  and approved by AICTE.
                </p>
              </div>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {siteConfig.accreditations.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/12 p-4 text-white shadow-lg shadow-black/10"
                >
                  <dt className="sr-only">Accreditation</dt>
                  <dd className="text-sm font-semibold leading-6">{item}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
