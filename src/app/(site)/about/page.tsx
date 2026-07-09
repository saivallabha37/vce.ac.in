import { siteConfig } from "@/lib/constants/site";

export default function AboutPage() {
  return (
    <section className="container py-14">
      <p className="text-sm font-semibold uppercase text-primary">About VCE</p>
      <h1 className="mt-2 text-4xl font-bold">A modern academic platform for a reputed institution</h1>
      <p className="mt-6 max-w-4xl text-lg leading-8 text-muted-foreground">
        Vasavi College of Engineering is a private un-aided non-minority autonomous institution
        sponsored by Vasavi Academy of Education, affiliated to Osmania University and approved by
        AICTE. The redesigned CMS platform consolidates the current site into accessible,
        searchable and staff-editable content.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <section className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold text-primary">Vision</h2>
          <p className="mt-3">{siteConfig.tagline}.</p>
        </section>
        <section className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold text-primary">Mission</h2>
          <p className="mt-3">
            To arm young brains with competitive technology and nurture holistic development of the
            individuals for a better tomorrow.
          </p>
        </section>
      </div>
    </section>
  );
}
