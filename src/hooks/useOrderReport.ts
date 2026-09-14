import { useQuery } from "@tanstack/react-query";
import {
  fetchOrderReportDetailed,
  type OrderReportFilters,
  type OrderReportResponse,
} from "@/lib/api/report";
import { queryKeys } from "@/lib/queryKeys";

export const useOrderReport = (filters: OrderReportFilters) => {
  return useQuery<OrderReportResponse, Error>({
    queryKey: queryKeys.orderReport(filters),
    queryFn: () => fetchOrderReportDetailed(filters),
    staleTime: 5 * 60 * 1000,
  });
};

