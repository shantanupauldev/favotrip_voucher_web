"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { SlCalender } from "react-icons/sl";

import { useVoucherPromotion } from "@/hooks/useVoucherPromotion";

import "swiper/css";
import "swiper/css/navigation";

const fallbackImg = "/hero.jpg";

const safeParse = (value) => {
  try {
    return Array.isArray(value)
      ? value
      : typeof value === "string"
      ? JSON.parse(value)
      : [];
  } catch {
    return [];
  }
};

const extractCampaignImage = (html) => {
  if (!html) return "";

  const doc = new DOMParser().parseFromString(html, "text/html");
  const img = doc.querySelector("img");
  if (!img) return "";

  let src = img.getAttribute("src")?.replace("../", "").trim();
  if (!src) return "";

  if (src.startsWith("data:") || src.startsWith("http")) {
    return src;
  }

  return `${process.env.NEXT_PUBLIC_BASE_IMG_URL}/${src}`;
};

export default function FetchVoucherCampaign({ packageCode }) {
  const { data: promotionData, isLoading } = useVoucherPromotion(packageCode);

  const campaignImage = useMemo(
    () => extractCampaignImage(promotionData?.additional_campaign_content),
    [promotionData?.additional_campaign_content]
  );

  const calendarImages = useMemo(
    () => safeParse(promotionData?.calendar_images).filter((img) => img?.url),
    [promotionData?.calendar_images]
  );

  const lastUpdated = promotionData?.last_cal_img_upload_timestamp || "";

  if (isLoading) return null;

  return (
    <section className="w-full">
      {campaignImage && (
        <div className="flex justify-center border border-gray-200 rounded-lg p-2">
          <Image
            src={campaignImage}
            alt="Campagne afbeelding"
            width={500}
            height={500}
            className="max-w-full w-full sm:w-[750px]"
            onError={(e) => (e.currentTarget.src = fallbackImg)}
          />
        </div>
      )}


      {calendarImages.length > 0 && (
        <div className="border border-gray-200 rounded-lg p-4 sm:p-6 bg-[#f4f8fc]">
          <div className="flex items-center gap-2 mb-4 text-black">
            <SlCalender size={20} />
            <h2 className="text-lg sm:text-[1.7rem] font-semibold">
              Reiskalender & beschikbaarheid
            </h2>
          </div>

          <div className="relative">
            {/* Prev */}
            <button className="calendar-prev absolute left-1 top-1/2 -translate-y-1/2 z-10">
              <div className="bg-white text-black w-8 h-8 rounded-full shadow flex items-center justify-center">
                ‹
              </div>
            </button>

            {/* Next */}
            <button className="calendar-next absolute right-1 top-1/2 -translate-y-1/2 z-10">
              <div className="bg-white text-black w-8 h-8 rounded-full shadow flex items-center justify-center">
                ›
              </div>
            </button>

            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                nextEl: ".calendar-next",
                prevEl: ".calendar-prev",
              }}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
              spaceBetween={12}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {calendarImages.map((img, i) => (
                <SwiperSlide key={i}>
                  <div className="shadow-sm rounded-lg overflow-hidden">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_BASE_IMG_URL}${img.url}`}
                      alt={`Kalender ${i + 1}`}
                      width={300}
                      height={200}
                      className="w-full h-auto object-cover"
                      onError={(e) => (e.currentTarget.src = fallbackImg)}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Timestamp */}
          <div className="text-[1rem] text-gray-600 leading-relaxed mt-5">
            {lastUpdated ? (
              <p>
                Bij een 0 in de kalender kan de voucher ingewisseld worden
                zonder bij te betalen. Op sommige dagen of bij specifiek door u
                gekozen locaties, upgrades, extraâ€™s en/of meerdere personen
                kan een meerprijs per persoon gelden. Deze meerprijs moet bij
                het inwisselen van de voucher bijbetaald worden. Bovenstaande
                beschikbaarheid en prijzen per persoon zijn voor het laatst
                bijgewerkt op{" "}
                {new Date(lastUpdated).toLocaleString("nl-NL", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            ) : (
              <p>Geen update beschikbaar.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
