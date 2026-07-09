import { getPayloadClient } from "@/lib/payload/client";
import { departments, events, notices, recruiters } from "./vce-data";

async function seed() {
  const payload = await getPayloadClient();

  for (const department of departments) {
    await payload.create({
      collection: "departments",
      data: {
        name: department.name,
        slug: department.slug,
        description: department.description,
        vision: department.vision,
        mission: department.mission,
        status: "published",
        publishedAt: new Date().toISOString()
      }
    });
  }

  for (const notice of notices) {
    await payload.create({
      collection: "notices",
      data: {
        title: notice.title,
        slug: notice.slug,
        category: notice.category,
        summary: notice.summary,
        status: "published",
        publishedAt: notice.date
      }
    });
  }

  for (const event of events) {
    await payload.create({
      collection: "events",
      data: {
        title: event.title,
        slug: event.slug,
        summary: event.summary,
        category: event.category,
        startDate: event.date,
        status: "published",
        publishedAt: event.date
      }
    });
  }

  for (const name of recruiters) {
    await payload.create({ collection: "recruiters", data: { name } });
  }
}

seed()
  .then(() => {
    console.log("Seed complete");
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
