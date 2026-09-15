import type { FleetVehicleTypeListItem } from "@/lib/api/fleet";

/**
 * API `iconUrl` is the primary image src when present.
 * Otherwise falls back to normalized `imageUrl` or legacy `icon` string.
 */
export function vehicleTypeImageSrc(
  vt: FleetVehicleTypeListItem,
): string | undefined {
  if (typeof vt.iconUrl === "string" && vt.iconUrl.trim()) {
    return vt.iconUrl.trim();
  }
  if (typeof vt.imageUrl === "string" && vt.imageUrl.trim()) {
    return vt.imageUrl.trim();
  }
  const raw = vt.icon;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  return undefined;
}
