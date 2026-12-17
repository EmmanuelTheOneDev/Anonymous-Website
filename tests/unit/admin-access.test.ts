import { describe, expect, it } from "vitest";
import { needsAdminRedirect } from "@/lib/admin/access";

describe("needsAdminRedirect", () => {
  it("lets unauthenticated visitors reach the login and recovery pages", () => {
    expect(needsAdminRedirect("/admin/login", false)).toBe(false);
    expect(needsAdminRedirect("/admin/update-password", false)).toBe(false);
  });

  it("redirects unauthenticated visitors from dashboard routes", () => {
    expect(needsAdminRedirect("/admin", false)).toBe(true);
    expect(needsAdminRedirect("/admin/products", false)).toBe(true);
    expect(needsAdminRedirect("/admin/requests", false)).toBe(true);
  });

  it("never redirects an authenticated admin", () => {
    expect(needsAdminRedirect("/admin", true)).toBe(false);
    expect(needsAdminRedirect("/admin/products", true)).toBe(false);
  });

  it("ignores public routes", () => {
    expect(needsAdminRedirect("/", false)).toBe(false);
    expect(needsAdminRedirect("/phones", false)).toBe(false);
  });
});
