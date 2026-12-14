"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

let clearTimeoutRef = null;

export const useVoucherStore = create(
  persist(
    (set, get) => ({
      validFrom: "",
      validUntil: "",
      voucherName: "",
      voucherImage: "",
      email: "",
      paxName: "",

      setVoucherData: (payload) => {
        // Reset timer in case user sets new data within the 1-min window
        if (clearTimeoutRef) clearTimeout(clearTimeoutRef);

        set({
          validFrom: payload.validFrom,
          validUntil: payload.validUntil,
          voucherName: payload.voucherName,
          voucherImage: payload.voucherImage,
          email: payload.email,
          paxName: payload.paxName,
        });

        // 🌒 Auto-clear after 1 minute
        clearTimeoutRef = setTimeout(() => {
          get().clearVoucherData();
        }, 60 * 1000);
      },

      clearVoucherData: () =>
        set({
          validFrom: "",
          validUntil: "",
          voucherName: "",
          voucherImage: "",
          email: "",
          paxName: "",
        }),
    }),
    {
      name: "voucher-checkout-store",
    }
  )
);
