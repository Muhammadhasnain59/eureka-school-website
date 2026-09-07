export type UserRole = "ADMIN" | "STAFF" | "PARENT";

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  campusId?: string;
}

export function isAdmin(role?: string): boolean {
  return role === "ADMIN";
}

export function isStaff(role?: string): boolean {
  return role === "STAFF" || role === "ADMIN";
}

export function isParent(role?: string): boolean {
  return role === "PARENT";
}

/**
 * Enforces strict data isolation: Parents can ONLY view records of their own linked children.
 * Admins and Staff can view student records across their allowed scope.
 */
export function canAccessStudent(user: UserSession, parentUserIdOfStudent?: string): boolean {
  if (user.role === "ADMIN" || user.role === "STAFF") {
    return true;
  }
  if (user.role === "PARENT") {
    return user.id === parentUserIdOfStudent;
  }
  return false;
}
