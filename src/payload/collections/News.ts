import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";
import { publishFields, seoFields, slugField } from "./fields";

export const News: CollectionConfig = {
  slug: "news",
  admin: { useAsTitle: "title", defaultColumns: ["title", "category", "publishedAt", "status"] },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    slugField,
    { name: "summary", type: "textarea", required: true },
    { name: "category", type: "text", required: true },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "body", type: "richText" },
    { name: "relatedContent", type: "relationship", relationTo: ["news", "events", "departments"], hasMany: true },
    ...publishFields,
    ...seoFields
  ]
};
