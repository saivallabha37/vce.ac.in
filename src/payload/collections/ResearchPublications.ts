import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const ResearchPublications: CollectionConfig = {
  slug: "research-publications",
  admin: { useAsTitle: "title" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "authors", type: "text", required: true },
    { name: "journal", type: "text" },
    { name: "year", type: "number" },
    { name: "doi", type: "text" },
    { name: "faculty", type: "relationship", relationTo: "faculty", hasMany: true },
    { name: "department", type: "relationship", relationTo: "departments" }
  ]
};
