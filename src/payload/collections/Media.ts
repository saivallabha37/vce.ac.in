import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticDir: "public/media",
    imageSizes: [
      { name: "thumbnail", width: 480 },
      { name: "card", width: 900 },
      { name: "hero", width: 1600 }
    ]
  },
  access: {
    read: publicRead,
    create: canEditContent,
    update: canEditContent,
    delete: canEditContent
  },
  fields: [
    { name: "alt", type: "text", required: true },
    { name: "caption", type: "text" }
  ]
};
