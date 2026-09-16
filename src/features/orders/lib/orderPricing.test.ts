import { describe, expect, it } from "vitest";
import {
  formatOrderMoney,
  getCouponAmountMissingMessage,
  getOrderAmount,
  type OrderSummaryData,
} from "./orderPricing";

const summary: OrderSummaryData = {
  breakdown: { basePrice: 150 },
  vehicles: [
    { vehicleTypeId: "bike", sessionId: "s1", totalPrice: 200 },
    { vehicleTypeId: "van", sessionId: "s1", totalPrice: 900 },
  ],
  currency: "ETB",
};

describe("getOrderAmount", () => {
  it("is undefined without an estimate", () => {
    expect(getOrderAmount({ fulfillmentType: "DROPOFF" }, null)).toBeUndefined();
  });

  it("uses the selected vehicle's price when session and vehicle match", () => {
    expect(
      getOrderAmount(
        { fulfillmentType: "PICKUP", selectedVehicleTypeId: "van", sessionId: " s1 " },
        summary,
      ),
    ).toBe(900);
  });

  it("is undefined for pickup orders until a vehicle is chosen", () => {
    expect(getOrderAmount({ fulfillmentType: "PICKUP" }, summary)).toBeUndefined();
  });

  it("falls back to base price, then first vehicle, then finalPrice for drop-off", () => {
    expect(getOrderAmount({ fulfillmentType: "DROPOFF" }, summary)).toBe(150);
    expect(
      getOrderAmount({ fulfillmentType: "DROPOFF" }, { ...summary, breakdown: null }),
    ).toBe(200);
    expect(
      getOrderAmount(
        { fulfillmentType: "DROPOFF", finalPrice: 75 },
        { breakdown: { basePrice: 0 }, vehicles: [] },
      ),
    ).toBe(75);
  });
});

describe("formatOrderMoney", () => {
  it("formats with a valid ISO currency", () => {
    expect(formatOrderMoney(1234.5, "USD")).toBe("$1,234.5");
  });

  it("formats as a plain number without a usable currency", () => {
    expect(formatOrderMoney(1234.5)).toBe("1,234.5");
    expect(formatOrderMoney(10, "Birr")).toBe("10");
  });

  it("shows a dash for missing amounts", () => {
    expect(formatOrderMoney(undefined)).toBe("—");
    expect(formatOrderMoney(Number.NaN)).toBe("—");
  });
});

describe("getCouponAmountMissingMessage", () => {
  it("asks for an estimate first", () => {
    expect(getCouponAmountMissingMessage({}, null)).toMatch(/Estimate the order first/);
  });

  it("asks for a vehicle on pickup orders", () => {
    expect(
      getCouponAmountMissingMessage({ fulfillmentType: "PICKUP" }, summary),
    ).toMatch(/Select a vehicle option/);
  });
});
