import { useMutation } from "@tanstack/react-query";
import { fetchVoucherCode } from "@/services/VoucherFormServices";

export const useVoucherCode = () => {
  return useMutation({
    mutationFn: (voucherId) => fetchVoucherCode(voucherId),
  });
};
