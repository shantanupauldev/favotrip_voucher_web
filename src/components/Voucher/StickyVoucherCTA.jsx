"use client";

import React from "react";

const StickyVoucherCTA = ({ show, price, isLoading, onClick }) => {
  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-30
        transition-all duration-500 ease-in-out
        ${
          show
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-full pointer-events-none"
        }
      `}
    >
      <div
        className="
          bg-white mx-auto max-w-[70rem]
          rounded-t-xl
          shadow-[0_-2px_10px_rgba(0,0,0,0.08)]
          border border-gray-200
          px-4 py-4
          flex flex-col sm:flex-row sm:justify-between
          items-center gap-4
        "
      >
        {/* Price */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="text-xs sm:text-[12px] text-[#4A4A69]">Voor:</span>

          <span className="text-2xl font-bold text-[#030728] leading-none">
            € {price ?? "--"}
          </span>

          <span className="text-xs sm:text-[12px] text-[#4A4A69]">
            per 2 Personen
          </span>
        </div>

        {/* CTA Button */}
        <button
          onClick={onClick}
          disabled={isLoading}
          className={`
            relative
            w-full sm:w-auto
      bg-gradient-to-r from-[#FF7B00] to-[#FF5500]
      hover:from-[#FF6600] hover:to-[#FF4400]
      text-white font-semibold px-6 py-4 
      rounded-md shadow-md transition-all duration-300 
      flex justify-center items-center gap-3 cursor-pointer
            ${
              isLoading ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.02]"
            }
          `}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-white/60 border-t-white rounded-full animate-spin" />
              Laden…
            </span>
          ) : (
            "Voucher bestellen"
          )}
        </button>
      </div>
    </div>
  );
};

export default StickyVoucherCTA;
