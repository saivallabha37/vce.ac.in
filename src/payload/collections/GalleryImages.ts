import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const GalleryImages: CollectionConfig = {
  slug: "gallery-images",
  admin: { useAsTitle: "title" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "album", type: "text", required: true },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "event", type: "relationship", relationTo: "events" },
    { name: "category", type: "text" }
  ]
};
