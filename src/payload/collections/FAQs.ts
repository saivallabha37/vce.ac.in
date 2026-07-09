import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const FAQs: CollectionConfig = {
  slug: "faqs",
  admin: { useAsTitle: "question" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "question", type: "text", required: true },
    { name: "answer", type: "textarea", required: true },
    { name: "category", type: "text", required: true },
    { name: "audience", type: "select", hasMany: true, options: ["Students", "Faculty", "Parents", "Recruiters", "Alumni", "Prospective Students"] }
  ]
};
