import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Vasavi College of Engineering",
    template: "%s | Vasavi College of Engineering"
  },
  description:
    "Modern CMS-powered website for Vasavi College of Engineering, Hyderabad.",
  icons: {
    icon: [
      {
        url: "/brand/vce-icon.png",
        type: "image/png"
      }
    ],
    apple: "/brand/vce-icon.png"
  },
  openGraph: {
    title: "Vasavi College of Engineering",
    description:
      "Autonomous engineering institution affiliated to Osmania University and approved by AICTE.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image"
  }
};

export const viewport: Viewport = {
  themeColor: "#a00010"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
