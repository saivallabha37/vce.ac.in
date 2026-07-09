import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Courses: CollectionConfig = {
  slug: "courses",
  admin: { useAsTitle: "name" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "level", type: "select", options: ["UG", "PG", "Certificate"], required: true },
    { name: "intake", type: "number" },
    { name: "department", type: "relationship", relationTo: "departments", required: true },
    { name: "description", type: "textarea" }
  ]
};
