import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Faculty: CollectionConfig = {
  slug: "faculty",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "designation", "department", "email"]
  },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: canEditContent
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "designation", type: "text", required: true },
    { name: "qualification", type: "text" },
    { name: "specialization", type: "text" },
    { name: "email", type: "email" },
    { name: "photo", type: "upload", relationTo: "media" },
    { name: "department", type: "relationship", relationTo: "departments", required: true },
    { name: "publications", type: "relationship", relationTo: "research-publications", hasMany: true }
  ]
};
