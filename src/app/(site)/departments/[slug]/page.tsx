import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { departments } from "@/seed/vce-data";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return departments.map((department) => ({ slug: department.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);
  return { title: department?.name ?? "Department" };
}

export default async function DepartmentDetailPage({ params }: Params) {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);
  if (!department) notFound();

  return (
    <article className="container py-14">
      <p className="text-sm font-semibold uppercase text-primary">Department</p>
      <h1 className="mt-2 text-4xl font-bold">{department.name}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{department.description}</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <section className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold text-primary">Vision</h2>
          <p className="mt-3 leading-7 text-muted-foreground">{department.vision}</p>
        </section>
        <section className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold text-primary">Mission</h2>
          <p className="mt-3 leading-7 text-muted-foreground">{department.mission}</p>
        </section>
      </div>
      <section className="mt-8 rounded-lg bg-muted p-6">
        <h2 className="text-xl font-semibold">Programmes</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          {department.programmes.map((programme) => (
            <li key={programme}>{programme}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
