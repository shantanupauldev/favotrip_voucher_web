import { useMutation } from "@tanstack/react-query";
import { createPaymentIntent } from "@/services/paymentIntent";

export const useCreatePaymentIntent = () => {
  return useMutation({
    mutationFn: (payload) => createPaymentIntent(payload),
  });
};
