import type { AdminSession } from "@/lib/auth";

export type Permission = "read" | "create" | "update" | "delete" | "manage-users" | "manage-settings";

const permissions: Record<AdminSession["role"], ReadonlySet<Permission>> = {
  owner: new Set(["read", "create", "update", "delete", "manage-users", "manage-settings"]),
  editor: new Set(["read", "create", "update"]),
  analyst: new Set(["read"])
};

export function can(session: AdminSession, permission: Permission) {
  return permissions[session.role].has(permission);
}
