import { useQuery } from "@tanstack/react-query";
import { getHotelsForVoucherDeals } from "@/services/hotelsServices";

export function useVoucherHotels(dealsId) {
  return useQuery({
    queryKey: ["voucher-hotels", dealsId],
    enabled: !!dealsId,
    queryFn: () => getHotelsForVoucherDeals(dealsId),
    staleTime: 5 * 60 * 1000,
  });
}
