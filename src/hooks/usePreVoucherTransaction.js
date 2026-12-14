import { useMutation } from "@tanstack/react-query";
import { preVoucherTransaction } from "@/services/preVoucherTransaction";

export const usePreVoucherTransaction = () => {
  return useMutation({
    mutationFn: (payload) => preVoucherTransaction(payload),
  });
};
