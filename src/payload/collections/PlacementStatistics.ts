import type { CollectionConfig } from "payload";
import { canEditContent, publicRead } from "./access";

export const PlacementStatistics: CollectionConfig = {
  slug: "placement-statistics",
  admin: { useAsTitle: "academicYear" },
  access: { read: publicRead, create: canEditContent, update: canEditContent, delete: canEditContent },
  fields: [
    { name: "academicYear", type: "text", required: true },
    { name: "department", type: "relationship", relationTo: "departments" },
    { name: "offers", type: "number" },
    { name: "studentsPlaced", type: "number" },
    { name: "highestPackageLpa", type: "number" },
    { name: "averagePackageLpa", type: "number" },
    { name: "recruiters", type: "relationship", relationTo: "recruiters", hasMany: true }
  ]
};
