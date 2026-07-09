import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { AcademicCalendar } from "@/payload/collections/AcademicCalendar";
import { Achievements } from "@/payload/collections/Achievements";
import { Courses } from "@/payload/collections/Courses";
import { Departments } from "@/payload/collections/Departments";
import { Downloads } from "@/payload/collections/Downloads";
import { Events } from "@/payload/collections/Events";
import { Faculty } from "@/payload/collections/Faculty";
import { FAQs } from "@/payload/collections/FAQs";
import { GalleryImages } from "@/payload/collections/GalleryImages";
import { Media } from "@/payload/collections/Media";
import { News } from "@/payload/collections/News";
import { Notices } from "@/payload/collections/Notices";
import { PlacementStatistics } from "@/payload/collections/PlacementStatistics";
import { Recruiters } from "@/payload/collections/Recruiters";
import { ResearchProjects } from "@/payload/collections/ResearchProjects";
import { ResearchPublications } from "@/payload/collections/ResearchPublications";
import { Testimonials } from "@/payload/collections/Testimonials";
import { Users } from "@/payload/collections/Users";
import { Videos } from "@/payload/collections/Videos";
import { SiteSettings } from "@/payload/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "- VCE CMS"
    }
  },
  collections: [
    Users,
    Media,
    Departments,
    Faculty,
    Courses,
    Events,
    News,
    Notices,
    ResearchPublications,
    ResearchProjects,
    Recruiters,
    PlacementStatistics,
    Achievements,
    Testimonials,
    GalleryImages,
    Videos,
    Downloads,
    AcademicCalendar,
    FAQs
  ],
  globals: [SiteSettings],
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI
    }
  }),
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET ?? "development-secret",
  typescript: {
    outputFile: path.resolve(dirname, "types/payload-types.ts")
  }
});
