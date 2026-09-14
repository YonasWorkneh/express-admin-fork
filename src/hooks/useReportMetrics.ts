import { useQuery } from "@tanstack/react-query";
import { fetchDashboardMetrics, type ReportFilters, type DashboardMetrics } from "@/lib/api/report";
import { queryKeys } from "@/lib/queryKeys";

export const useReportMetrics = (filters: ReportFilters) => {
  return useQuery<DashboardMetrics, Error>({
    queryKey: queryKeys.reportMetrics(filters),
    queryFn: () => fetchDashboardMetrics(filters),
    staleTime: 5 * 60 * 1000,
  });
};
