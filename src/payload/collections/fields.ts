import type { Field } from "payload";

export const slugField: Field = {
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: {
    description: "URL-safe identifier, for example computer-science-engineering."
  }
};

export const seoFields: Field[] = [
  {
    name: "seo",
    type: "group",
    fields: [
      { name: "title", type: "text" },
      { name: "description", type: "textarea" },
      { name: "canonicalUrl", type: "text" },
      { name: "openGraphImage", type: "upload", relationTo: "media" }
    ]
  }
];

export const publishFields: Field[] = [
  {
    name: "status",
    type: "select",
    defaultValue: "draft",
    options: [
      { label: "Draft", value: "draft" },
      { label: "Published", value: "published" },
      { label: "Archived", value: "archived" }
    ],
    required: true,
    index: true
  },
  { name: "publishedAt", type: "date" }
];
