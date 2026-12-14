import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

let resetTimerRef = null;

export const useCheckoutFormStore = create(
  persist(
    (set, get) => ({
      formData: {
        firstName: "",
        lastName: "",
        email: "",
        termsAccepted: false,
      },

      setFormValue: (key, value) => {
        if (resetTimerRef) clearTimeout(resetTimerRef);

        set((state) => ({
          formData: { ...state.formData, [key]: value },
        }));

        resetTimerRef = setTimeout(() => {
          get().resetForm();
        }, 5 * 60 * 1000);
      },

      resetForm: () =>
        set({
          formData: {
            firstName: "",
            lastName: "",
            email: "",
            termsAccepted: false,
          },
        }),
    }),
    {
      name: "checkout-form-storage",

      // ✅ Official fix — now SSR-safe
      storage: createJSONStorage(() => localStorage),
    }
  )
);
