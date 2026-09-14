import { useQuery } from "@tanstack/react-query";
import {
  fetchDashboardCustomers,
  type DashboardCustomersReportFilters,
  type DashboardCustomersReportResponse,
} from "@/lib/api/report";
import { queryKeys } from "@/lib/queryKeys";

export const useDashboardCustomers = (filters: DashboardCustomersReportFilters) => {
  return useQuery<DashboardCustomersReportResponse, Error>({
    queryKey: queryKeys.dashboardCustomers(filters),
    queryFn: () => fetchDashboardCustomers(filters),
    staleTime: 5 * 60 * 1000,
  });
};
