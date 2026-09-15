import { format } from "date-fns";
import type { OrderDetailApi } from "@/types/orderDetail";
import { mapOrderCategoryLinesToForm } from "@/utils/orderCategories";

export function isoToDatetimeLocal(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return format(d, "yyyy-MM-dd'T'HH:mm");
}

export const ETHIO_COUNTRY_CODE = "+251";
export const phoneRegex = /^\+251[79]\d{8}$/;

/** Only digits; first digit must be 7 or 9; max 9 digits total. */
export function normalizeEthioMobileLocalInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  let out = "";
  for (let i = 0; i < digits.length && out.length < 9; i++) {
    const ch = digits[i]!;
    if (out.length === 0) {
      if (ch === "7" || ch === "9") out += ch;
    } else {
      out += ch;
    }
  }
  return out;
}

/** Values of the create/edit order form. */
export type OrderFormValues = ReturnType<typeof createEmptyFormValues>;

export function createEmptyFormValues() {
  return {
    serviceTypeId: "",
    fulfillmentType: "DROPOFF",
    name: "",
    email: "",
    phone: ETHIO_COUNTRY_CODE,
    weight: 0,
    categoryIds: [] as string[],
    /** Per-category quantity, keyed by categoryId — one entry per selected category. */
    categoryQuantities: {} as Record<string, number>,
    isFragile: false,
    shipmentType: "",
    shippingScope: "",
    length: 0,
    width: 0,
    height: 0,
    pickupAddress: "",
    pickupLatitude: 0,
    pickupLongitude: 0,
    cost: 0,
    senderEntity: "",
    isUnusual: false,
    destination: "",
    unusualReason: "",
    receiverName: "",
    receiverEmail: "",
    receiverPhone: ETHIO_COUNTRY_CODE,
    receiverAddress: "",
    receiverLatitude: 0,
    receiverLongitude: 0,
    pickupDate: "",
    deliveryDate: "",
    branchId: "",
    branchSearch: "",
    originCity: "",
    destinationCity: "",
    selectedVehicleTypeId: "",
    sessionId: "",
    vehicleTypeIds: [] as string[],
    validatedNotes: "",
    finalPrice: 0,
    paymentType: "",
    // Cash
    receiptNumber: "",
    // Bank transfer
    bankName: "",
    referenceNumber: "",
    accountName: "",
    accountNumber: "",
    depositedAt: "",
    // Check
    checkNumber: "",
    checkIssueDate: "",
    checkDueDate: "",
    payerName: "",
    // Credit
    couponCode: "",
    couponValidated: false,
  };
}

export type DevPrefillOptions = {
  serviceTypeId?: string;
  categoryIds?: string[];
  branchId?: string;
  branchSearch?: string;
};

/** Dev-only: sensible sample values for every create-order field except emails. */
export function createDevPrefillFormValues(options: DevPrefillOptions = {}) {
  const base = createEmptyFormValues();
  const now = new Date();
  const pickup = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  const delivery = new Date(now.getTime() + 26 * 60 * 60 * 1000);
  const categoryIds = options.categoryIds ?? [];
  const categoryQuantities = Object.fromEntries(
    categoryIds.map((id, index) => [id, index === 0 ? 2 : 1]),
  );

  return {
    ...base,
    serviceTypeId: options.serviceTypeId ?? "",
    fulfillmentType: "DROPOFF",
    name: "Abebe Kebede",
    email: "",
    phone: `${ETHIO_COUNTRY_CODE}911234567`,
    weight: 2.5,
    categoryIds,
    categoryQuantities,
    isFragile: true,
    shipmentType: "PARCEL",
    shippingScope: "TOWN",
    length: 30,
    width: 20,
    height: 15,
    pickupAddress: "Bole Road, near Edna Mall, Addis Ababa",
    pickupLatitude: 8.9806,
    pickupLongitude: 38.7578,
    cost: 0,
    senderEntity: "",
    isUnusual: false,
    destination: "TOWN",
    unusualReason: "",
    receiverName: "Sara Hailu",
    receiverEmail: "",
    receiverPhone: `${ETHIO_COUNTRY_CODE}922345678`,
    receiverAddress: "CMC Michael, near Friendship Business Center, Addis Ababa",
    receiverLatitude: 9.0227,
    receiverLongitude: 38.7469,
    pickupDate: format(pickup, "yyyy-MM-dd'T'HH:mm"),
    deliveryDate: format(delivery, "yyyy-MM-dd'T'HH:mm"),
    branchId: options.branchId ?? "",
    branchSearch: options.branchSearch ?? "",
    originCity: "Addis Ababa",
    destinationCity: "Addis Ababa",
    selectedVehicleTypeId: "",
    sessionId: "",
    vehicleTypeIds: [] as string[],
    validatedNotes: "Dev prefill — sample notes",
    finalPrice: 0,
    paymentType: "bank_transfer",
    receiptNumber: "RCPT-DEV-001",
    bankName: "Commercial Bank of Ethiopia",
    referenceNumber: "TRX-DEV-998877",
    accountName: "Abebe Kebede",
    accountNumber: "1000123456789",
    depositedAt: format(now, "yyyy-MM-dd'T'HH:mm"),
    checkNumber: "CHK-000451",
    checkIssueDate: format(now, "yyyy-MM-dd"),
    checkDueDate: format(delivery, "yyyy-MM-dd"),
    payerName: "Abebe Kebede",
    couponCode: "CRD-DEVTEST01",
    couponValidated: false,
  };
}

export function mapOrderDetailToFormValues(o: OrderDetailApi) {
  const base = createEmptyFormValues();
  const st = o.serviceType;
  const serviceTypeId =
    typeof st === "object" && st && "id" in st ? (st as { id: string }).id : "";
  const lat = Number.parseFloat(String(o.deliveryAddress?.lat ?? 0)) || 0;
  const lng = Number.parseFloat(String(o.deliveryAddress?.long ?? 0)) || 0;
  const addrParts = [
    o.deliveryAddress?.addressLine,
    o.deliveryAddress?.landMark,
    o.deliveryAddress?.city,
  ].filter(Boolean);
  const vehicleTypeId = o.vehicleTypeId?.trim();
  const pickupLat = Number.parseFloat(String(o.pickupAddress?.lat ?? 0)) || 0;
  const pickupLng = Number.parseFloat(String(o.pickupAddress?.long ?? 0)) || 0;
  const pickupAddrParts = [
    o.pickupAddress?.addressLine,
    o.pickupAddress?.landMark,
    o.pickupAddress?.city,
  ].filter(Boolean);

  const { categoryIds, categoryQuantities } = mapOrderCategoryLinesToForm(o);

  return {
    ...base,
    serviceTypeId,
    fulfillmentType: (o.fulfillmentType as string) || "DROPOFF",
    receiverName: o.receiver?.name ?? "",
    receiverEmail: o.receiver?.email ?? "",
    receiverPhone: o.receiver?.phone || ETHIO_COUNTRY_CODE,
    receiverAddress: addrParts.join(", ") || "",
    receiverLatitude: lat,
    receiverLongitude: lng,
    pickupAddress: pickupAddrParts.join(", ") || "",
    pickupLatitude: pickupLat,
    pickupLongitude: pickupLng,
    weight: o.weight ?? 0,
    isFragile: Boolean(o.isFragile),
    isUnusual: Boolean(o.isUnusual),
    unusualReason: o.unusualReason ?? "",
    shipmentType: (o.shipmentType as string) ?? "",
    destination: String(o.shippingScope ?? "TOWN").toUpperCase(),
    categoryIds,
    categoryQuantities,
    length: o.length ?? 0,
    width: o.width ?? 0,
    height: o.height ?? 0,
    branchId: o.branch?.id ?? "",
    branchSearch: o.branch?.name ?? "",
    vehicleTypeIds: vehicleTypeId ? [vehicleTypeId] : [],
    validatedNotes: o.validatedNotes ?? o.notes ?? "",
    finalPrice: typeof o.finalPrice === "number" ? o.finalPrice : 0,
    pickupDate: isoToDatetimeLocal(o.pickupDate),
    deliveryDate: isoToDatetimeLocal(o.deliveryDate),
    name: o.customer?.name ?? "",
    email: o.customer?.email ?? "",
    phone: o.customer?.phone || ETHIO_COUNTRY_CODE,
    originCity: o.originCityRaw ?? "",
    destinationCity: o.destinationCityRaw ?? "",
    selectedVehicleTypeId: "",
    sessionId: "",
  };
}
