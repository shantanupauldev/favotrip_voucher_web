"use client";

import React from "react";

const VoucherCTAButton = ({ onClick, isLoading, fullWidth = true }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`
        relative
        ${fullWidth ? "w-full lg:w-[400px]" : "w-auto"}
        bg-gradient-to-r from-[#FF7B00] to-[#FF5500]
        hover:from-[#FF6600] hover:to-[#FF4400]
        text-white font-semibold
        py-4 px-6
        rounded-md shadow-md
        transition-all duration-300
        flex items-center justify-center gap-3 cursor-pointer
            duration-300
        ${isLoading ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.02]"}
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
  );
};

export default VoucherCTAButton;
