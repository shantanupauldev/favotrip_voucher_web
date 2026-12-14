import { useMutation } from "@tanstack/react-query";
import { saveCheckoutFrom } from "@/services/checkoutFormSave";

export const useSaveCheckoutForm = () => {
  return useMutation({
    mutationFn: (payload) => saveCheckoutFrom(payload),
  });
};
