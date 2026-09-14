import { useQuery } from "@tanstack/react-query";
import {
  fetchRevenueReport,
  type RevenueReportFilters,
  type RevenueReportResponse,
} from "@/lib/api/report";
import { queryKeys } from "@/lib/queryKeys";

export const useRevenueReport = (filters: RevenueReportFilters) => {
  return useQuery<RevenueReportResponse, Error>({
    queryKey: queryKeys.revenueReport(filters),
    queryFn: () => fetchRevenueReport(filters),
    staleTime: 5 * 60 * 1000,
  });
};
