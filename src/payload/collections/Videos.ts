import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Videos: CollectionConfig = {
  slug: "videos",
  admin: { useAsTitle: "title" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "youtubeUrl", type: "text", required: true },
    { name: "thumbnail", type: "upload", relationTo: "media" },
    { name: "category", type: "text" },
    { name: "department", type: "relationship", relationTo: "departments" }
  ]
};
