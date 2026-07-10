import { Footer } from "@/components/footer/footer";
import { Navbar } from "@/components/navbar/navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="content" className="margintop">{children}</main>
      <Footer />
    </div>
  );
}
