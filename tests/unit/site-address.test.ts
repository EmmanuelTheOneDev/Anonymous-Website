import { describe, expect, it } from "vitest";
import { SHOP_ADDRESS, SHOP_ADDRESS_LINES } from "@/lib/site";

describe("shop address", () => {
  it("uses the owner-approved two-line address", () => {
    expect(SHOP_ADDRESS_LINES).toEqual(["23, Ola Ayeni street", "Computer village ikeja"]);
    expect(SHOP_ADDRESS).toBe("23, Ola Ayeni street, Computer village ikeja");
  });
});
