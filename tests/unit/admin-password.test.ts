import { describe, expect, it } from "vitest";
import { validatePasswordChange } from "@/lib/admin/password";

describe("validatePasswordChange", () => {
  it("requires both fields", () => {
    expect(validatePasswordChange("", "")).toBe("Enter and confirm your new password.");
    expect(validatePasswordChange("strong-pass", "")).toBe("Enter and confirm your new password.");
  });

  it("requires matching passwords", () => {
    expect(validatePasswordChange("strong-pass", "different-pass")).toBe("Passwords do not match.");
  });

  it("requires at least 8 characters", () => {
    expect(validatePasswordChange("short", "short")).toBe("Use at least 8 characters.");
  });

  it("accepts a valid change", () => {
    expect(validatePasswordChange("strong-pass", "strong-pass")).toBeNull();
  });
});
