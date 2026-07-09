import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Recruiters: CollectionConfig = {
  slug: "recruiters",
  admin: { useAsTitle: "name" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "website", type: "text" },
    { name: "industry", type: "text" }
  ]
};
