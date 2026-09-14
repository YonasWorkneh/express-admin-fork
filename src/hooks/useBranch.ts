import { useQuery } from "@tanstack/react-query";
import { fetchBranches, type ListBranchesParams } from "@/lib/api/branch";
import type { BranchListResponse } from "@/types/types";
import { queryKeys } from "@/lib/queryKeys";

export const useBranches = (params: ListBranchesParams = {}) => {
  return useQuery<BranchListResponse, Error>({
    queryKey: queryKeys.branches(params),
    queryFn: () => fetchBranches(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
