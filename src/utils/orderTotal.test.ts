import { describe, expect, it } from "vitest";
import { getOrderTotalAmount } from "./orderTotal";

describe("getOrderTotalAmount", () => {
  it("prefers finalPrice, including numeric strings", () => {
    expect(getOrderTotalAmount({ finalPrice: "120.5", payment: { amount: 99 } })).toBe(120.5);
  });

  it("falls back to the payment amount", () => {
    expect(getOrderTotalAmount({ finalPrice: null, payment: { amount: "80" } })).toBe(80);
    expect(getOrderTotalAmount({ finalPrice: "", payment: { amount: 80 } })).toBe(80);
  });

  it("is null when neither is a number", () => {
    expect(getOrderTotalAmount({ finalPrice: "abc", payment: null })).toBeNull();
    expect(getOrderTotalAmount({})).toBeNull();
  });
});
