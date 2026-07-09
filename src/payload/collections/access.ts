import type { Access } from "payload";

export const isAuthenticated: Access = ({ req }) => Boolean(req.user);

export const isAdmin: Access = ({ req }) => {
  const role = req.user?.role;
  return role === "super-admin" || role === "administrator";
};

export const canEditContent: Access = ({ req }) => {
  const role = req.user?.role;
  return ["super-admin", "administrator", "department-admin", "faculty-editor", "content-editor"].includes(
    String(role)
  );
};

export const publicRead: Access = () => true;
