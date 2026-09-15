import type { CreatePaymentInput } from "@/lib/api/payment";
import type { OrderFormValues } from "./orderForm";

/** Order body sent to POST /order and (diffed) to PATCH /order/:id. */
export interface ConvertedShipment {
  name?: string;
  email?: string;
  phone?: string;
  receiverName: string;
  receiverEmail?: string;
  receiverPhone: string;
  serviceTypeId: string;
  fulfillmentType: string;
  weight: number;
  categories?: { categoryId: string; quantity: number }[];
  isFragile: boolean;
  shipmentType: string;
  shippingScope: string;
  isDelivery?: boolean;
  pickupAddress?: { lat: string; long: string };
  deliveryAddress: { lat: string; long: string };
  isUnusual: boolean;
  unusualReason: string;
  /** ISO timestamps */
  pickupDate?: string;
  deliveryDate?: string;
  branchId?: string;
  width?: number;
  height?: number;
  length?: number;
  /** Regional and international orders only. */
  originCity?: string;
  destinationCity?: string;
  selectedVehicleTypeId?: string;
  /** From the pricing summary vehicle row; required with the selected vehicle on create. */
  sessionId?: string;
  vehicleTypeIds?: string[];
  /** Payment is created via POST /payment first, then echoed onto the order. */
  paymentType?: string;
  payment?: CreatePaymentInput;
}

export function applySenderToShipmentPayload(
  converted: ConvertedShipment,
  values: {
    name?: string;
    email?: string;
    phone?: string;
  },
) {
  converted.name = String(values.name ?? "").trim();
  if (values.email) converted.email = String(values.email ?? "").trim();
  converted.phone = String(values.phone ?? "").trim();
}

/** Builds the `categories` array (categoryId + per-category quantity) shared by the pricing estimate and order-create payloads. */
export function buildCategoriesPayload(_values: {
  categoryIds?: unknown;
  categoryQuantities?: Record<string, unknown>;
}): { categoryId: string; quantity: number }[] {
  const ids: string[] = Array.from(
    new Set(
      (Array.isArray(_values.categoryIds) ? _values.categoryIds : [])
        .map((id: unknown) => String(id ?? "").trim())
        .filter(Boolean) as string[],
    ),
  );
  const quantities = _values.categoryQuantities || {};
  return ids.map((categoryId) => ({
    categoryId,
    quantity: Number(quantities[categoryId]) || 1,
  }));
}

/** Include parcel dimensions only when > 0 so zeros are omitted from the payload. */
export function applyParcelDimensions(
  converted: ConvertedShipment,
  values: {
    shipmentType?: string;
    width?: unknown;
    height?: unknown;
    length?: unknown;
  },
) {
  if (values.shipmentType !== "PARCEL") return;
  const width = Number(values.width);
  const height = Number(values.height);
  const length = Number(values.length);
  if (Number.isFinite(width) && width > 0) converted.width = width;
  if (Number.isFinite(height) && height > 0) converted.height = height;
  if (Number.isFinite(length) && length > 0) converted.length = length;
}

/** Builds the API shipment payload from form values; shared so edit-mode can diff against the originally loaded values. */
export function buildConvertedShipment(
  _values: OrderFormValues,
  isGeneralEdit: boolean,
): ConvertedShipment {
  const isPickupSubmit = _values.fulfillmentType === "PICKUP";
  const converted: ConvertedShipment = {
    receiverName: _values.receiverName,

    receiverPhone: _values.receiverPhone,

    serviceTypeId: _values.serviceTypeId,
    fulfillmentType: _values.fulfillmentType,
    isDelivery: isPickupSubmit,

    weight: _values.weight,
    isFragile: _values.isFragile,
    shipmentType: _values.shipmentType,
    shippingScope: _values.destination,

    deliveryAddress: {
      lat: String(_values.receiverLatitude),
      long: String(_values.receiverLongitude),
    },

    isUnusual: _values.isUnusual,
    unusualReason: _values.unusualReason,

    deliveryDate: _values.deliveryDate
      ? new Date(_values.deliveryDate).toISOString()
      : undefined,
    vehicleTypeIds: [...(_values.vehicleTypeIds || [])],
  };

  if (!isGeneralEdit) {
    converted.selectedVehicleTypeId = _values.selectedVehicleTypeId;
    converted.sessionId = _values.sessionId?.trim();
  }
  if (_values.receiverEmail != "")
    converted.receiverEmail = _values.receiverEmail;

  if (_values.fulfillmentType === "PICKUP") {
    converted.pickupAddress = {
      lat: String(_values.pickupLatitude),
      long: String(_values.pickupLongitude),
    };
    if (_values.pickupDate) {
      converted.pickupDate = new Date(_values.pickupDate).toISOString();
    }
  }

  if (
    _values.destination === "REGIONAL" ||
    _values.destination === "INTERNATIONAL"
  ) {
    converted.originCity = _values.originCity;
    converted.destinationCity = _values.destinationCity;
  }

  const branchIdTrim = String(_values.branchId ?? "").trim();
  if (branchIdTrim) {
    converted.branchId = branchIdTrim;
  }

  applySenderToShipmentPayload(converted, _values);

  const categories = buildCategoriesPayload(_values);
  if (categories.length > 0) {
    converted.categories = categories;
  }

  applyParcelDimensions(converted, _values);

  return converted;
}

/** Shallow key diff (deep-compared via JSON) between the submitted and originally loaded payload, so edit PATCHes only send what changed. */
export function diffShipmentPayload(
  current: ConvertedShipment,
  original: ConvertedShipment,
): Partial<ConvertedShipment> {
  const changed: Partial<ConvertedShipment> = {};
  (Object.keys(current) as (keyof ConvertedShipment)[]).forEach((key) => {
    if (JSON.stringify(current[key]) !== JSON.stringify(original[key])) {
      (changed as Record<string, unknown>)[key] = current[key];
    }
  });
  return changed;
}
