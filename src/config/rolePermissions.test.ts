import { describe, expect, it } from "vitest";
import { Permission, hasAnyPermission, hasPermission } from "./rolePermissions";

describe("role permissions", () => {
  it("grants super admins everything", () => {
    for (const p of Object.values(Permission)) {
      expect(hasPermission("SUPER_ADMIN", p)).toBe(true);
    }
  });

  it("limits other roles to their list", () => {
    expect(hasPermission("FINANCE_MANAGER", Permission.REPORT)).toBe(true);
    expect(hasPermission("FINANCE_MANAGER", Permission.FLEET)).toBe(false);
  });

  it("denies unknown or missing roles", () => {
    expect(hasPermission("SOME_NEW_ROLE", Permission.DASHBOARD)).toBe(false);
    expect(hasPermission(null, Permission.DASHBOARD)).toBe(false);
    expect(hasAnyPermission(undefined, [Permission.DASHBOARD])).toBe(false);
  });
});
