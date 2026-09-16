import { describe, expect, it } from "vitest";
import {
  ETHIO_COUNTRY_CODE,
  isoToDatetimeLocal,
  mapOrderDetailToFormValues,
  normalizeEthioMobileLocalInput,
} from "./orderForm";
import { buildOrderValidationSchema } from "./orderFormSchema";
import type { OrderDetailApi } from "@/types/orderDetail";

describe("normalizeEthioMobileLocalInput", () => {
  it("keeps digits, requires a leading 7 or 9 and caps at 9 digits", () => {
    expect(normalizeEthioMobileLocalInput("91-123 45678999")).toBe("911234567");
    expect(normalizeEthioMobileLocalInput("0911")).toBe("911");
    expect(normalizeEthioMobileLocalInput("abc")).toBe("");
  });
});

describe("isoToDatetimeLocal", () => {
  it("returns an empty string for missing or invalid input", () => {
    expect(isoToDatetimeLocal(null)).toBe("");
    expect(isoToDatetimeLocal("not a date")).toBe("");
  });

  it("round-trips to the same instant in local time", () => {
    const iso = "2026-05-04T08:15:00.000Z";
    expect(new Date(isoToDatetimeLocal(iso)).toISOString()).toBe(iso);
  });
});

describe("mapOrderDetailToFormValues", () => {
  it("maps an order into edit-form values with safe defaults", () => {
    const values = mapOrderDetailToFormValues({
      serviceType: { id: "svc-1" },
      receiver: { name: "Sara" },
      deliveryAddress: { lat: "9.5", long: "38.1", addressLine: "Bole", city: "Addis" },
      shippingScope: "regional",
      vehicleTypeId: " v1 ",
      finalPrice: 300,
    } as unknown as OrderDetailApi);

    expect(values.serviceTypeId).toBe("svc-1");
    expect(values.receiverName).toBe("Sara");
    expect(values.receiverPhone).toBe(ETHIO_COUNTRY_CODE);
    expect(values.receiverAddress).toBe("Bole, Addis");
    expect(values.receiverLatitude).toBe(9.5);
    expect(values.destination).toBe("REGIONAL");
    expect(values.vehicleTypeIds).toEqual(["v1"]);
    expect(values.finalPrice).toBe(300);
    expect(values.fulfillmentType).toBe("DROPOFF");
  });
});

describe("buildOrderValidationSchema", () => {
  const schema = buildOrderValidationSchema();

  it("rejects phone numbers that are not +251 then 9 digits starting with 7 or 9", async () => {
    await expect(schema.validateAt("phone", { phone: "+251811111111" })).rejects.toThrow();
    await expect(schema.validateAt("phone", { phone: "+251911111111" })).resolves.toBeTruthy();
  });

  it("requires a pickup address only for pickup orders", async () => {
    await expect(
      schema.validateAt("pickupAddress", { fulfillmentType: "PICKUP", pickupAddress: "" }),
    ).rejects.toThrow("Pickup address is required");
    await expect(
      schema.validateAt("pickupAddress", { fulfillmentType: "DROPOFF", pickupAddress: "" }),
    ).resolves.toBe("");
  });

  it("requires a validated coupon for credit payments", async () => {
    await expect(
      schema.validateAt("couponValidated", { paymentType: "credit", couponValidated: false }),
    ).rejects.toThrow("Validate the coupon code");
  });
});
