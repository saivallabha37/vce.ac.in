import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";
import { publishFields, seoFields, slugField } from "./fields";

export const Departments: CollectionConfig = {
  slug: "departments",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "hod", "status"]
  },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: canEditContent
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField,
    { name: "description", type: "textarea", required: true },
    { name: "vision", type: "textarea" },
    { name: "mission", type: "textarea" },
    { name: "hod", type: "relationship", relationTo: "faculty" },
    { name: "faculty", type: "relationship", relationTo: "faculty", hasMany: true },
    { name: "courses", type: "relationship", relationTo: "courses", hasMany: true },
    { name: "events", type: "relationship", relationTo: "events", hasMany: true },
    { name: "news", type: "relationship", relationTo: "news", hasMany: true },
    { name: "heroImage", type: "upload", relationTo: "media" },
    ...publishFields,
    ...seoFields
  ]
};
