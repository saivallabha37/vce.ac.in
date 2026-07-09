import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const AcademicCalendar: CollectionConfig = {
  slug: "academic-calendar",
  admin: { useAsTitle: "title" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "academicYear", type: "text", required: true },
    { name: "startDate", type: "date", required: true },
    { name: "endDate", type: "date" },
    { name: "category", type: "text" },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "download", type: "relationship", relationTo: "downloads" }
  ]
};
