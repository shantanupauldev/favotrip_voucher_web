"use client";

import React from "react";
import { useVoucherPromotion } from "@/hooks/useVoucherPromotion";

const iconMapper = {
  hotelLight: "/Map/hotel.png",
  mugHotLight: "/Map/coffee.png",
  leftRightLight: "/Map/local.png",
  ticketLight: "/Map/local.png",
  calendarDaysLight: "/Map/calendar.png",
  faceGrinStarsLight: "/Map/calendar.png",
};

const Promotion = ({ packageCode }) => {
  const { data, isLoading, isError } = useVoucherPromotion(packageCode);

  const voucherPromotion = data?.voucher_promotion || [];

  if (!packageCode) return null;

  if (isLoading) {
    return <div className="p-6 text-gray-600">Laden van promotie…</div>;
  }

  if (isError || !data) {
    return (
      <div className="p-6 text-red-600">Kon promotiegegevens niet laden.</div>
    );
  }

  return (
    <section className="space-y-10">
      {voucherPromotion.length > 0 && (
        <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <h2 className="sm:text-[1.7rem] text-[22px] font-semibold text-gray-900 px-6 sm:pt-1 pt-6">
            Deze speciale aanbieding bevat
          </h2>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-6 sm:px-4 py-8 text-[18px] text-gray-800 m-4 sm:border sm:border-gray-200 rounded-lg">
            {voucherPromotion.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <img
                  src={iconMapper[item.icon] || "/Map/hotel.png"}
                  alt={item.icon}
                  className="w-6 h-6 mt-1 flex-shrink-0"
                />
                <div className="leading-snug">{item.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default Promotion;
