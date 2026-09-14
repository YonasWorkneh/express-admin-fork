import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchCoupons,
  updateCoupon,
  deactivateCoupon,
  type UpdateCouponInput,
} from "@/lib/api/payment";
import { queryKeys } from "@/lib/queryKeys";

export const COUPONS_QUERY_KEY = queryKeys.coupons;

export function useCoupons() {
  return useQuery({
    queryKey: COUPONS_QUERY_KEY,
    queryFn: fetchCoupons,
    staleTime: 30 * 1000,
  });
}

export function useInvalidateCoupons() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: COUPONS_QUERY_KEY });
  };
}

export function useUpdateCoupon() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCouponInput }) =>
      updateCoupon(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: COUPONS_QUERY_KEY });
    },
  });
}

export function useDeactivateCoupon() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deactivateCoupon(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: COUPONS_QUERY_KEY });
    },
  });
}
