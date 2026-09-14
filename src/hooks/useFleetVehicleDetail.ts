import { useQuery } from "@tanstack/react-query";
import { fetchFleetVehicleById } from "@/lib/api/fleet";
import type { FleetVehicleDetailApi } from "@/types/types";
import { queryKeys } from "@/lib/queryKeys";

export function useFleetVehicleDetail(id: string | undefined) {
  return useQuery<FleetVehicleDetailApi, Error>({
    queryKey: queryKeys.fleetVehicleDetail(id),
    queryFn: () => fetchFleetVehicleById(id!),
    enabled: Boolean(id?.trim()),
    staleTime: 5 * 60 * 1000,
  });
}
