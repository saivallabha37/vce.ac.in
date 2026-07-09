import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";
import { publishFields, seoFields, slugField } from "./fields";

export const Events: CollectionConfig = {
  slug: "events",
  admin: { useAsTitle: "title", defaultColumns: ["title", "category", "startDate", "status"] },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    slugField,
    { name: "summary", type: "textarea", required: true },
    { name: "category", type: "text", required: true },
    { name: "startDate", type: "date", required: true },
    { name: "endDate", type: "date" },
    { name: "venue", type: "text" },
    { name: "organizer", type: "text" },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "gallery", type: "relationship", relationTo: "gallery-images", hasMany: true },
    { name: "body", type: "richText" },
    ...publishFields,
    ...seoFields
  ]
};
