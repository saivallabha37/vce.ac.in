import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/constants/site";

const usefulLinks = [
  ["Admissions", "/admissions"],
  ["Academic Calendar", "/academics/calendar"],
  ["Placements", "/placements"],
  ["Downloads", "/downloads"],
  ["Anti Ragging Policy", "/student-life/anti-ragging"],
  ["Contact", "/contact"]
];

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/brand/vce-logo.png"
              alt="Vasavi College of Engineering logo"
              width={72}
              height={72}
              className="h-[72px] w-[72px] rounded-full bg-white object-contain"
            />
            <h2 className="text-2xl font-bold">{siteConfig.name}</h2>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/85">{siteConfig.description}</p>
          <p className="mt-4 text-sm text-white/85">{siteConfig.address}</p>
        </div>
        <div>
          <h3 className="font-semibold">Useful Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            {usefulLinks.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Contact</h3>
          <dl className="mt-4 space-y-2 text-sm text-white/85">
            <div>
              <dt className="sr-only">Phone</dt>
              <dd>{siteConfig.phone}</dd>
            </div>
            <div>
              <dt className="sr-only">Email</dt>
              <dd>{siteConfig.email}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm text-white/85">
        Copyright Vasavi College of Engineering, Hyderabad. All Rights Reserved.
      </div>
    </footer>
  );
}
