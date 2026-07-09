import { SearchBox } from "@/components/search/search-box";

export default function SearchPage() {
  return (
    <section className="container py-14">
      <p className="text-sm font-semibold uppercase text-primary">Search</p>
      <h1 className="mt-2 text-4xl font-bold">Find VCE content</h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Search across departments, notices, events, downloads, research and faculty records.
      </p>
      <div className="mt-8">
        <SearchBox />
      </div>
    </section>
  );
}
