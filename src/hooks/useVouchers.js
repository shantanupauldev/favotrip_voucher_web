import { useQuery } from "@tanstack/react-query";
import { VoucherService } from "../services/voucherService";

export const useVouchers = () => {
  return useQuery({
    queryKey: ["package-as-voucher"],
    queryFn: VoucherService.getAll,
    staleTime: 5 * 60 * 1000,
    retry:1,
  });
};
