"use client";

import { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function VoucherGallery({ images = [] }) {
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_IMG_URL || "";

  const mobileImages = useMemo(() => images.slice(0, 2), [images]);
  const desktopImages = useMemo(() => images.slice(0, 3), [images]);

  const openGallery = useCallback((index) => {
    setCurrentIndex(index);
    setShowGalleryModal(true);
  }, []);

  if (!images.length) return null;

  return (
    <>
      {/* 📱 Mobile */}
      <section className="grid grid-cols-2 sm:hidden">
        {mobileImages.map((img, i) => {
          const extraCount = images.length - 2;
          const isLast = i === 1 && extraCount > 0;

          return (
            <div
              key={i}
              onClick={() => openGallery(i)}
              className={`relative cursor-pointer overflow-hidden ${
                isLast ? "brightness-75" : ""
              }`}
            >
              <Image
                src={`${baseUrl}${img.url}`}
                alt={`Gallery image ${i + 1}`}
                width={500}
                height={300}
                sizes="50vw"
                loading={i === 0 ? "eager" : "lazy"}
                className="h-44 w-full object-cover"
              />

              {isLast && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white text-lg font-semibold">
                  + {extraCount} afbeeldingen
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* 🖥 Desktop */}
      <section className="mt-8 hidden grid-cols-3 sm:grid">
        {desktopImages.map((img, i) => {
          const extraCount = images.length - 3;
          const isLast = i === 2 && extraCount > 0;

          return (
            <div
              key={i}
              onClick={() => openGallery(i)}
              className={`relative cursor-pointer overflow-hidden ${
                isLast ? "brightness-75" : ""
              }`}
            >
              <Image
                src={`${baseUrl}${img.url}`}
                alt={`Gallery image ${i + 1}`}
                width={600}
                height={400}
                sizes="(min-width: 640px) 33vw"
                loading={i === 0 ? "eager" : "lazy"}
                className="h-56 sm:h-64 w-full object-cover"
              />

              {isLast && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white text-lg font-semibold">
                  + {extraCount} afbeeldingen
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* 🖼 Modal */}
      {showGalleryModal && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70"
          onClick={() => setShowGalleryModal(false)}
        >
          <div
            className="relative w-full max-w-3xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute right-3 top-3 z-10 rounded bg-black/60 px-3 py-1 text-white"
              onClick={() => setShowGalleryModal(false)}
            >
              ✕
            </button>

            <Swiper
              initialSlide={currentIndex}
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              className="h-[420px]"
            >
              {images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div className="relative h-full w-full">
                    <Image
                      src={`${baseUrl}${img.url}`}
                      alt={`Slide ${idx + 1}`}
                      fill
                      sizes="(min-width: 768px) 768px, 100vw"
                      loading="lazy"
                      className="object-cover"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
}
