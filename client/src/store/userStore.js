import { recordAuditLog } from "../engine/auditEngine";

/**
 * CENTRAL USER DATABASE (SIMULATED)
 */
export const users = [];

/**
 * Add Student
 */
export function addStudent({ name, roll }) {
  const user = {
    id: crypto.randomUUID(),
    name,
    roll,
    type: "STUDENT",
    role: "STUDENT",
    createdAt: new Date(),
  };

  users.push(user);

  recordAuditLog({
    actorId: "admin_001",
    username: "super.admin",
    role: "SUPER_ADMIN",
    action: "ADD_STUDENT",
    target: user.id,
    oldValue: null,
    newValue: user,
  });

  return user;
}

/**
 * Add Teacher
 */
export function addTeacher({ name, subject }) {
  const user = {
    id: crypto.randomUUID(),
    name,
    subject,
    type: "TEACHER",
    role: "TEACHER",
    createdAt: new Date(),
  };

  users.push(user);

  recordAuditLog({
    actorId: "admin_001",
    username: "super.admin",
    role: "SUPER_ADMIN",
    action: "ADD_TEACHER",
    target: user.id,
    oldValue: null,
    newValue: user,
  });

  return user;
}

/**
 * Assign Role (THIS IS REAL POWER)
 */
export function assignRole(userId, newRole) {
  const user = users.find((u) => u.id === userId);
  if (!user) return;

  const oldRole = user.role;
  user.role = newRole;

  recordAuditLog({
    actorId: "admin_001",
    username: "super.admin",
    role: "SUPER_ADMIN",
    action: "ASSIGN_ROLE",
    target: user.id,
    oldValue: oldRole,
    newValue: newRole,
  });
}
