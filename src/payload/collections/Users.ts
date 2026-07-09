import type { CollectionConfig } from "payload";
import { isAdmin } from "./access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"]
  },
  access: {
    read: isAdmin,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "content-editor",
      options: [
        { label: "Super Admin", value: "super-admin" },
        { label: "Administrator", value: "administrator" },
        { label: "Department Admin", value: "department-admin" },
        { label: "Faculty Editor", value: "faculty-editor" },
        { label: "Content Editor", value: "content-editor" },
        { label: "Public User", value: "public-user" }
      ]
    },
    { name: "department", type: "relationship", relationTo: "departments" }
  ]
};
