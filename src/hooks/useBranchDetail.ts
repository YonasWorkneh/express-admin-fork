import { useQuery } from "@tanstack/react-query";
import { fetchBranchById } from "@/lib/api/branch";
import type { BranchDetailApi } from "@/types/types";
import { queryKeys } from "@/lib/queryKeys";

export function useBranchDetail(id: string | undefined) {
  return useQuery<BranchDetailApi, Error>({
    queryKey: queryKeys.branchDetail(id),
    queryFn: () => fetchBranchById(id!),
    enabled: Boolean(id?.trim()),
    staleTime: 5 * 60 * 1000,
  });
}
