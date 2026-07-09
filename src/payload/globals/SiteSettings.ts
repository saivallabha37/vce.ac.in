import type { GlobalConfig } from "payload";
import { canEditContent, publicRead } from "@/payload/collections/access";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: publicRead,
    update: canEditContent
  },
  fields: [
    { name: "collegeName", type: "text", required: true, defaultValue: "Vasavi College of Engineering" },
    { name: "tagline", type: "text" },
    { name: "address", type: "textarea" },
    { name: "phone", type: "text" },
    { name: "email", type: "email" },
    {
      name: "navigation",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true }
      ]
    },
    { name: "announcementBar", type: "textarea" }
  ]
};
