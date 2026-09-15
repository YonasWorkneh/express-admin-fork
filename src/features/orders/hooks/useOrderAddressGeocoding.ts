import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import type { Order } from "@/types/types";
import { reverseGeocode } from "@/lib/geo/reverseGeocode";

type AddressKind = "pickupAddress" | "deliveryAddress";
type CacheKey = "pickup" | "delivery";

type Address = Order["pickupAddress"];

/** True when the label is missing/unknown but coordinates are present. */
const needsLabel = (
  address: Address | undefined,
): address is Address & { lat: string; long: string } =>
  Boolean(
    address &&
      (address.addressLine === "Unknown" ||
        address.landMark === "Unknown" ||
        !address.addressLine ||
        address.addressLine.trim() === "") &&
      address.lat &&
      address.long,
  );

/**
 * Fills in missing pickup/delivery address labels by reverse-geocoding their
 * coordinates. Each order/address is looked up at most once per mount.
 */
export function useOrderAddressGeocoding(
  orders: Order[],
  setOrders: Dispatch<SetStateAction<Order[]>>,
  enabled: boolean,
) {
  const cacheRef = useRef<Record<string, Partial<Record<CacheKey, string>>>>({});

  useEffect(() => {
    if (!enabled || orders.length === 0) return;

    const resolve = (order: Order, kind: AddressKind, key: CacheKey) => {
      const address = order[kind];
      const cache = (cacheRef.current[order.id] ??= {});
      if (!needsLabel(address) || cache[key]) return;

      cache[key] = "Loading...";
      void reverseGeocode(address.lat, address.long).then((label) => {
        cache[key] = label;
        setOrders((prev) =>
          prev.map((o) =>
            o.id === order.id
              ? { ...o, [kind]: { ...o[kind], landMark: label, addressLine: label } }
              : o,
          ),
        );
      });
    };

    for (const order of orders) {
      resolve(order, "pickupAddress", "pickup");
      resolve(order, "deliveryAddress", "delivery");
    }
  }, [orders, enabled, setOrders]);
}
