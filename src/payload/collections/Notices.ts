import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";
import { publishFields, slugField } from "./fields";

export const Notices: CollectionConfig = {
  slug: "notices",
  admin: { useAsTitle: "title", defaultColumns: ["title", "category", "publishedAt", "status"] },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    slugField,
    { name: "category", type: "text", required: true },
    { name: "summary", type: "textarea", required: true },
    { name: "download", type: "relationship", relationTo: "downloads" },
    { name: "audience", type: "select", hasMany: true, options: ["Students", "Faculty", "Parents", "Recruiters", "Alumni", "Prospective Students"] },
    ...publishFields
  ]
};
