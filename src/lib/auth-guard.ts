import { auth } from "@/auth";

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "EMPLOYEE";

export const ALL_ADMIN_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN", "EMPLOYEE"];
export const MANAGER_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN"];

/**
 * Ensures the current request has an authenticated user with one of the allowed roles.
 * Throws an Error("Unauthorized") if unauthenticated or lacking permission.
 */
export async function requireRole(allowedRoles: UserRole[] = MANAGER_ROLES) {
  const session = await auth();
  const role = session?.user?.role as UserRole | undefined;

  if (!session?.user?.id || !role || !allowedRoles.includes(role)) {
    throw new Error("Unauthorized");
  }

  return session;
}
