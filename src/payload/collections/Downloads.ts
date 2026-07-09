import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Downloads: CollectionConfig = {
  slug: "downloads",
  admin: { useAsTitle: "title", defaultColumns: ["title", "category", "updatedAt"] },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "category", type: "text", required: true, index: true },
    { name: "file", type: "upload", relationTo: "media", required: true },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "description", type: "textarea" }
  ]
};
