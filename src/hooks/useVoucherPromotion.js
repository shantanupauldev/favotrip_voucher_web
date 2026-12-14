import { useQuery } from "@tanstack/react-query";
import { fetchVoucherPromotion } from "@/services/fetchVoucherPromotion";

export function useVoucherPromotion(packageCode) {
  return useQuery({
    queryKey: ["voucher-promotion", packageCode],
    enabled: !!packageCode,
    queryFn: () => fetchVoucherPromotion(packageCode),
    staleTime: 5 * 60 * 1000,
  });
}
