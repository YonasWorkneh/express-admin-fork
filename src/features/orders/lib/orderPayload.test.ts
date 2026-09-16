import { describe, expect, it } from "vitest";
import { createEmptyFormValues } from "./orderForm";
import {
  buildCategoriesPayload,
  buildConvertedShipment,
  diffShipmentPayload,
} from "./orderPayload";

const baseValues = () => ({
  ...createEmptyFormValues(),
  name: "  Abebe Kebede ",
  phone: "+251911234567",
  receiverName: "Sara",
  receiverPhone: "+251922345678",
  serviceTypeId: "svc-1",
  weight: 2,
  destination: "TOWN",
  receiverLatitude: 9.02,
  receiverLongitude: 38.74,
});

describe("buildCategoriesPayload", () => {
  it("dedupes ids, trims them and defaults quantity to 1", () => {
    expect(
      buildCategoriesPayload({
        categoryIds: [" a ", "a", "b", ""],
        categoryQuantities: { a: 3 },
      }),
    ).toEqual([
      { categoryId: "a", quantity: 3 },
      { categoryId: "b", quantity: 1 },
    ]);
  });

  it("returns an empty list when nothing is selected", () => {
    expect(buildCategoriesPayload({})).toEqual([]);
  });
});

describe("buildConvertedShipment", () => {
  it("builds a drop-off payload without pickup data", () => {
    const payload = buildConvertedShipment(baseValues(), false);
    expect(payload.isDelivery).toBe(false);
    expect(payload.pickupAddress).toBeUndefined();
    expect(payload.deliveryAddress).toEqual({ lat: "9.02", long: "38.74" });
    expect(payload.shippingScope).toBe("TOWN");
    expect(payload.name).toBe("Abebe Kebede");
    expect(payload).not.toHaveProperty("email");
    expect(payload).not.toHaveProperty("receiverEmail");
    expect(payload).not.toHaveProperty("originCity");
  });

  it("adds pickup address and date for pickup orders", () => {
    const payload = buildConvertedShipment(
      {
        ...baseValues(),
        fulfillmentType: "PICKUP",
        pickupLatitude: 8.98,
        pickupLongitude: 38.75,
        pickupDate: "2026-01-02T10:30",
      },
      false,
    );
    expect(payload.isDelivery).toBe(true);
    expect(payload.pickupAddress).toEqual({ lat: "8.98", long: "38.75" });
    expect(payload.pickupDate).toBe(new Date("2026-01-02T10:30").toISOString());
  });

  it("sends cities only for regional and international orders", () => {
    const values = { ...baseValues(), originCity: "Addis", destinationCity: "Adama" };
    expect(buildConvertedShipment(values, false).originCity).toBeUndefined();
    const regional = buildConvertedShipment({ ...values, destination: "REGIONAL" }, false);
    expect(regional.originCity).toBe("Addis");
    expect(regional.destinationCity).toBe("Adama");
  });

  it("omits parcel dimensions that are zero", () => {
    const payload = buildConvertedShipment(
      { ...baseValues(), shipmentType: "PARCEL", width: 10, height: 0, length: 5 },
      false,
    );
    expect(payload.width).toBe(10);
    expect(payload.length).toBe(5);
    expect(payload).not.toHaveProperty("height");
  });

  it("never sends parcel dimensions for non-parcel shipments", () => {
    const payload = buildConvertedShipment(
      { ...baseValues(), shipmentType: "DOCUMENT", width: 10 },
      false,
    );
    expect(payload).not.toHaveProperty("width");
  });

  it("leaves pricing session fields out when editing", () => {
    const values = { ...baseValues(), selectedVehicleTypeId: "veh-1", sessionId: " s1 " };
    expect(buildConvertedShipment(values, false).sessionId).toBe("s1");
    const edit = buildConvertedShipment(values, true);
    expect(edit).not.toHaveProperty("sessionId");
    expect(edit).not.toHaveProperty("selectedVehicleTypeId");
  });
});

describe("diffShipmentPayload", () => {
  it("returns only the keys whose values changed", () => {
    const original = buildConvertedShipment(baseValues(), true);
    const current = buildConvertedShipment(
      { ...baseValues(), receiverName: "Hana", receiverLatitude: 1 },
      true,
    );
    expect(diffShipmentPayload(current, original)).toEqual({
      receiverName: "Hana",
      deliveryAddress: { lat: "1", long: "38.74" },
    });
  });

  it("returns an empty object when nothing changed", () => {
    const payload = buildConvertedShipment(baseValues(), true);
    expect(diffShipmentPayload(payload, { ...payload })).toEqual({});
  });
});
