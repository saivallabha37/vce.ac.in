import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";
import { publishFields, slugField } from "./fields";

export const Achievements: CollectionConfig = {
  slug: "achievements",
  admin: { useAsTitle: "title" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    slugField,
    { name: "summary", type: "textarea" },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "image", type: "upload", relationTo: "media" },
    ...publishFields
  ]
};
