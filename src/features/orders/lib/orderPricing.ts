export interface OrderSummaryBreakdown {
  categoryId?: string;
  qty?: number;
  actualWeight?: number;
  chargeableWeight?: number;
  basePrice?: number;
  distance?: number;
}

export interface OrderSummaryVehicle {
  sessionId?: string;
  vehicleTypeId: string;
  vehicleName?: string;
  imageUrl?: string | null;
  type?: string;
  commission?: number;
  totalPrice?: number;
}

export interface OrderSummaryData {
  breakdown: OrderSummaryBreakdown | null;
  vehicles: OrderSummaryVehicle[];
  currency?: string;
}

/** Response shape from `POST /pricing/order/summary` (accept drop-off verify). */
export interface PricingVehicleLine {
  commission?: number;
  imageUrl: string | null;
  iconUrl?: string | null;
  profit?: number;
  sessionId: string;
  totalPrice: number;
  type?: string;
  vat?: number;
  vehicleName: string;
  vehicleTypeId: string;
}

export interface PricingData {
  baseFee: number;
  distanceKm: number;
  sessionId: string;
  vehicles: PricingVehicleLine[];
}

export interface PricingResponse {
  success: boolean;
  message: string;
  data: PricingData;
}

/** API may return `PricingData` and/or legacy `breakdown` / `currency` fields */
export type PricingSummaryApiData = Partial<PricingData> & {
  breakdown?: OrderSummaryBreakdown;
  currency?: string;
  result?: { currency?: string };
  vehicles?: unknown[];
};

export function formatOrderMoney(
  amount: number | undefined,
  currency?: string,
): string {
  if (amount === undefined || Number.isNaN(amount)) return "—";
  const c = currency?.trim();
  if (c && c.length === 3) {
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: c,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(amount);
    } catch {
      /* invalid ISO code */
    }
  }
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/** For PICKUP, the price of the selected vehicle; otherwise the flat estimate for the order. */
export function getOrderAmount(
  values: {
    fulfillmentType?: string;
    selectedVehicleTypeId?: string;
    sessionId?: string;
    finalPrice?: number;
  },
  summary: OrderSummaryData | null,
): number | undefined {
  if (!summary) return undefined;

  const selectedVehicle = summary.vehicles.find(
    (v) =>
      v.vehicleTypeId === values.selectedVehicleTypeId &&
      (v.sessionId?.trim() ?? "") === String(values.sessionId ?? "").trim(),
  );
  if (
    selectedVehicle?.totalPrice != null &&
    Number.isFinite(selectedVehicle.totalPrice) &&
    selectedVehicle.totalPrice > 0
  ) {
    return selectedVehicle.totalPrice;
  }

  if (values.fulfillmentType === "PICKUP") {
    // Estimate exists, but the user still needs to pick a priced vehicle option.
    return undefined;
  }

  const candidates = [
    summary.breakdown?.basePrice,
    summary.vehicles[0]?.totalPrice,
    typeof values.finalPrice === "number" ? values.finalPrice : undefined,
  ];
  for (const candidate of candidates) {
    if (candidate != null && Number.isFinite(candidate) && candidate > 0) {
      return candidate;
    }
  }
  return undefined;
}

export function getCouponAmountMissingMessage(
  values: { fulfillmentType?: string; selectedVehicleTypeId?: string },
  summary: OrderSummaryData | null,
): string {
  if (!summary) {
    return "Estimate the order first so the coupon amount is known.";
  }
  if (
    values.fulfillmentType === "PICKUP" &&
    !String(values.selectedVehicleTypeId ?? "").trim()
  ) {
    return "Select a vehicle option first so the coupon amount is known.";
  }
  return "Could not determine the order amount for this coupon. Re-estimate the order and try again.";
}
