import type { Metadata } from "next";
import Link from "next/link";
import { departments } from "@/seed/vce-data";

export const metadata: Metadata = {
  title: "Departments",
  description: "Academic departments at Vasavi College of Engineering."
};

export default function DepartmentsPage() {
  return (
    <section className="container py-14">
      <p className="text-sm font-semibold uppercase text-primary">Departments</p>
      <h1 className="mt-2 text-4xl font-bold">Academic departments</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {departments.map((department) => (
          <Link key={department.id} href={`/departments/${department.slug}`} className="rounded-lg border p-6 hover:bg-muted">
            <h2 className="text-xl font-semibold text-primary">{department.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{department.description}</p>
            <p className="mt-4 text-sm font-semibold">Programmes: {department.programmes.join(", ")}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
