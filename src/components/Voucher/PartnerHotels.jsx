"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaBed, FaStar, FaXmark } from "react-icons/fa6";
import { BsDot } from "react-icons/bs";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";

import { useVoucherHotels } from "@/hooks/useVoucherHotels";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export default function PartnerHotels({ hotelIds = [], hotelInfo, dealsId }) {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const { data: hotels = [], isLoading } = useVoucherHotels(dealsId);

  if (isLoading) {
    return (
      <div className="py-10 text-center text-gray-600">
        Hotels laden...
      </div>
    );
  }

  const matchedHotels = hotels.filter((h) =>
    hotelIds.includes(h.hotel_id)
  );

  return (
    <section className="py-8 px-4 sm:px-6 border border-gray-200 rounded-lg bg-white">
      {/* Title */}
      <h2 className="text-[22px] sm:text-[1.7rem] font-semibold mb-4 flex items-center gap-2 text-gray-950">
        <FaBed size={26} />
        {hotelInfo}
      </h2>

      {!matchedHotels.length ? (
        <p className="text-gray-600 text-sm sm:text-base">
          Geen hotels gevonden voor dit arrangement.
        </p>
      ) : (
        <ul className="space-y-3">
          {matchedHotels.map((hotel) => (
            <li
              key={hotel.hotel_id}
              onClick={() => setSelectedHotel(hotel)}
              className="flex items-center gap-2 sm:gap-3 cursor-pointer hover:text-blue-700"
            >
              <BsDot className="text-blue-600 text-2xl sm:text-3xl" />

              <span className="text-black text-[15px] sm:text-[18px] font-medium">
                {hotel.hotel_name}
              </span>

              <span className="flex text-yellow-400">
                {[...Array(hotel.star_rating || 3)].map((_, i) => (
                  <FaStar key={i} size={14} />
                ))}
              </span>
            </li>
          ))}
        </ul>
      )}
      {selectedHotel && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-3 sm:px-6">
          <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative p-4 sm:p-6">
            <button
              onClick={() => setSelectedHotel(null)}
              className="absolute top-3 right-3 bg-gray-200 rounded-full p-2 z-10 cursor-pointer"
            >
              <FaXmark size={18} />
            </button>

            <h3 className="text-xl sm:text-2xl font-semibold text-center mb-4 text-black">
              {selectedHotel.hotel_name}
            </h3>
            <Swiper
              modules={[Navigation, Thumbs]}
              navigation
              thumbs={
                thumbsSwiper && !thumbsSwiper.destroyed
                  ? { swiper: thumbsSwiper }
                  : undefined
              }
              className="rounded-lg overflow-hidden"
            >
              {selectedHotel.images_ext?.slice(0, 6).map((img, i) => (
                <SwiperSlide key={i}>
                  <Image
                    src={img.url.replace("{size}", "1024x768")}
                    width={1024}
                    height={768}
                    alt=""
                    className="w-full h-[220px] sm:h-[420px] object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            <Swiper
              onSwiper={setThumbsSwiper}
              slidesPerView={4}
              spaceBetween={10}
              watchSlidesProgress
              breakpoints={{
                0: { slidesPerView: 3 },
                640: { slidesPerView: 4 },
              }}
              className="mt-3"
            >
              {selectedHotel.images_ext?.slice(0, 6).map((img, i) => (
                <SwiperSlide key={i}>
                  <Image
                    src={img.url.replace("{size}", "240x180")}
                    width={240}
                    height={180}
                    alt="hotel images"
                    className="rounded-md object-cover cursor-pointer h-[70px] sm:h-[90px]"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="mt-5">
              <p className="text-black mb-2 text-sm sm:text-base">
                📍 {selectedHotel.address}, {selectedHotel.city}
              </p>

              <div
                className="text-black text-sm sm:text-base leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: selectedHotel.description,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
