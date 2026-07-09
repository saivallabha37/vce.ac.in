import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const ResearchProjects: CollectionConfig = {
  slug: "research-projects",
  admin: { useAsTitle: "title" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "summary", type: "textarea" },
    { name: "principalInvestigator", type: "relationship", relationTo: "faculty" },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "fundingAgency", type: "text" },
    { name: "amount", type: "number" },
    { name: "status", type: "select", options: ["Ongoing", "Completed", "Proposed"] }
  ]
};
