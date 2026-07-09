const items = ["Campus", "Laboratories", "Student Activities", "Conferences", "Achievements", "Sports"];

export function GalleryPreview() {
  return (
    <section id="gallery" className="container py-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase text-primary">Gallery</p>
          <h2 className="mt-2 text-3xl font-bold">Campus moments and event albums</h2>
        </div>
      </div>
      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, index) => (
          <div
            key={item}
            className="mb-4 break-inside-avoid rounded-lg border bg-muted p-6"
            style={{ minHeight: `${150 + (index % 3) * 48}px` }}
          >
            <span className="text-lg font-semibold text-primary">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
