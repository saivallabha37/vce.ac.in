import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: { useAsTitle: "name" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text" },
    { name: "quote", type: "textarea", required: true },
    { name: "photo", type: "upload", relationTo: "media" }
  ]
};
