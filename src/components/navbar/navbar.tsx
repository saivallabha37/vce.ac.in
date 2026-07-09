import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { navbarSections, siteConfig } from "@/lib/constants/site";

function NavbarDropdown({
  label,
  href,
  columns
}: {
  label: string;
  href: string;
  columns: { title: string; links: { label: string; href: string }[] }[];
}) {
  return (
    <div className="group">
      <Link
        href={href}
        className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-white/70 hover:text-primary"
      >
        {label}
        <span className="text-xs transition-transform duration-200 group-hover:translate-y-[1px]">▾</span>
      </Link>
      <div className="invisible absolute left-1/2 top-[calc(100%+1rem)] z-50 w-[min(1120px,calc(100vw-2rem))] -translate-x-1/2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_28px_80px_-30px_rgba(15,23,42,0.42)]">
          <div className="grid gap-0 md:grid-cols-2 xl:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title} className="min-w-0 border-b border-slate-100/80 p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:p-7">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                  {column.title}
                </p>
                <div className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <Link
                      key={`${link.href}-${link.label}`}
                      href={link.href}
                      className="group/link flex items-start gap-2 text-sm leading-6 text-slate-800 transition-colors hover:text-primary"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-primary/35 transition-colors group-hover/link:bg-primary" />
                      <span>{link.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-secondary focus:px-3 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <div className="border-b border-primary/10 bg-primary py-2 text-sm text-primary-foreground">
        <div className="container flex flex-wrap items-center justify-between gap-2">
          <span>{siteConfig.affiliation}</span>
          <span>{siteConfig.phone}</span>
        </div>
      </div>
      <div className="container pt-3">
        <nav
          className="flex min-h-20 items-center gap-6 rounded-[32px] border border-white/55 bg-white/78 px-4 py-3 shadow-[0_16px_50px_-30px_rgba(15,23,42,0.5)] backdrop-blur-2xl"
          aria-label="Primary navigation"
        >
          <Link href="/" className="flex min-w-64 items-center gap-3">
          <Image
            src="/brand/vce-logo.png"
            alt="Vasavi College of Engineering logo"
            width={64}
            height={64}
            priority
            className="h-16 w-16 object-contain"
          />
            <span className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-primary">{siteConfig.shortName}</span>
              <span className="max-w-40 text-sm font-medium leading-5 text-slate-600">{siteConfig.name}</span>
            </span>
          </Link>
          <div className="relative hidden flex-1 items-center justify-center gap-1 xl:flex">
            {navbarSections.map((item) => (
              <NavbarDropdown key={item.label} label={item.label} href={item.href} columns={item.columns} />
            ))}
          </div>
          <Link
            href="/search"
            aria-label="Search website"
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50 hover:text-primary"
          >
            <Search className="h-5 w-5" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
