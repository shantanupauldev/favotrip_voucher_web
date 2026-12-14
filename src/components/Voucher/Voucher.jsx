"use client";

import { useEffect, useState, useMemo, startTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { fetchVoucherBySlug } from "@/services/sendAllToPackage";
import { decodeSlug } from "@/lib/decodeSlug";
import { getSessionId } from "@/lib/tracking/ids.client";
import { writeLog } from "@/utils/logger";
import VoucherSkeleton from "@/components/Constant/VoucherSkeleton";
import { getDeviceInfo } from "@/utils/deviceInfo";

const PartnerHotels = dynamic(() => import("./PartnerHotels"), { ssr: false });
const ActivitySection = dynamic(() => import("./ActivitySection"), {
  ssr: false,
});
const Fetchoucher = dynamic(() => import("./Fetchoucher"), { ssr: false });
const VoucherSteps = dynamic(() => import("./VoucherSteps"), { ssr: false });
const AdditionalInfo = dynamic(() => import("./AdditionalInfo"), {
  ssr: false,
});
const Promotion = dynamic(() => import("./Promotion"), { ssr: false });
const StickyVoucherCTA = dynamic(() => import("./StickyVoucherCTA"), {
  ssr: false,
});
const VoucherGallery = dynamic(() => import("./VoucherGallery"), {
  ssr: false,
});

export default function Voucher({ slug }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const decoded = useMemo(() => decodeSlug(slug), [slug]);
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [isButtonStickyLoading, setIsButtonStickyLoading] = useState(false);

  const {
    data: voucherData,
    isLoading: loadingVoucher,
    isError: voucherError,
  } = useQuery({
    queryKey: ["voucher", decoded],
    queryFn: () => fetchVoucherBySlug(decoded),
    enabled: !!decoded,
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
  });


  // Logs dont touch this
    useEffect(() => {
    if (!decoded) return;

    const utm = {};
    searchParams.forEach((value, key) => {
      utm[key] = value;
    });
    const logDevice = async () => {
      const device = await getDeviceInfo();
      writeLog("User Device Info on landing page:", { device });
    };

    logDevice();

    writeLog("Start=>Landing Page : Voucher page visited with attribution", {
      voucherSlug: decoded,
      page: "vouchers/[slug]",
      utm,
      source: Object.fromEntries(searchParams),
    });
  }, [decoded, searchParams]);

  useEffect(() => {
    let lastKnownScrollY = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      const viewportHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      const scrollableDistance = fullHeight - viewportHeight;
      if (scrollableDistance <= 0) return setShowStickyCTA(false);

      const progress = (scrollY / scrollableDistance) * 100;
      const isDesktop = window.innerWidth >= 1024;
      const revealThreshold = isDesktop ? 14 : 6;

      if (Math.abs(scrollY - lastKnownScrollY) > 3) {
        setShowStickyCTA(progress > revealThreshold);
        lastKnownScrollY = scrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleVoucherClick = () => {
    setIsButtonLoading(true);

    writeLog("Landing page : User Click on CTA button>>", {
      voucherSlug: decoded,
      voucherId: voucherData?.voucher_id,
      position: "Main",
    });

    startTransition(() => {
      router.push(`/check-out/${decoded}`);
    });
  };

  const handleVoucherStickyButtonClick = () => {
    setIsButtonStickyLoading(true);

    writeLog("Landing page : User Click on Sticky CTA button>>", {
      voucherSlug: decoded,
      voucherId: voucherData?.voucher_id,
      position: "Sticky button",
    });

    startTransition(() => {
      router.push(`/check-out/${decoded}`);
    });
  };

  if (loadingVoucher) return <VoucherSkeleton />;

  if (voucherError || !voucherData) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <p className="text-red-600">Fout bij laden van vouchergegevens.</p>
      </div>
    );
  }

  const data = voucherData;

  return (
    <main className="bg-white md:pt-24 pt-14">
      <div className="relative w-full md:h-[490px] h-[150px] overflow-hidden">
        <Image
          src={
            data.deals_img
              ? `${process.env.NEXT_PUBLIC_BASE_IMG_URL}${data.deals_img}`
              : "/hero.jpg"
          }
          fill
          preload
          sizes="100vw"
          alt={data.title || "Voucher"}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl sm:px-6">
        <section className="sm:-mt-24 relative z-10">
          <div className="bg-white p-5 sm:p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Image
                    src="/bed-icon.svg"
                    width={24}
                    height={24}
                    unoptimized
                    priority
                    className="w-6 h-6"
                    alt="bed logo"
                  />
                  <span className="font-medium text-black">+</span>
                  <Image
                    src="/ticket-icon.svg"
                    width={24}
                    height={24}
                    unoptimized
                    priority
                    className="w-6 h-6"
                    alt="ticket logo"
                  />
                </div>
                <h1 className="text-xl sm:text-2xl font-bold leading-snug text-black">
                  {data?.title}
                </h1>
                <button className="bg-[#0A8DE9] px-3 py-1 mt-2 text-white text-sm font-semibold rounded-md flex items-center gap-2">
                  <Image
                    src="/ticket-white.svg"
                    width={16}
                    height={16}
                    unoptimized
                    priority
                    className="w-4 h-4"
                    alt="ticket logo"
                  />
                  Voucher
                </button>
              </div>
              <div className="flex flex-col items-center lg:items-end lg:min-w-[340px]">
                <div className="text-left lg:text-right">
                  <div className="flex justify-end mb-1">
                    {data?.discount > 0 && (
                      <div className="bg-red-500 text-white font-semibold px-3 py-1.5 rounded-md text-sm w-fit">
                        -{data.discount}%
                      </div>
                    )}
                  </div>
                  <span className="text-xs sm:text-[12px] text-[#4A4A69]">
                    Voor:
                  </span>{" "}
                  <span className="text-2xl font-bold text-[#030728]">
                    € {Number(data?.selling_price).toFixed(0)}
                  </span>{" "}
                  <span className="text-xs sm:text-[12px] text-[#4A4A69]">
                    per 2 personen
                  </span>
                </div>
                <button
                  onClick={handleVoucherClick}
                  disabled={isButtonLoading}
                  className={`
            mt-4
            w-full lg:w-[400px]
            bg-gradient-to-r from-[#FF8B33] to-[#F56A00]
            hover:from-[#FF9A4D] hover:to-[#F56A00]
            text-white font-semibold
            py-4
            rounded-md
            text-base
            shadow-md
            transition-all
            flex items-center justify-center gap-3 cursor-pointer
            duration-300
            ${
              isButtonLoading
                ? "opacity-70 cursor-not-allowed"
                : "hover:scale-[1.02]"
            }
          `}
                >
                  {isButtonLoading ? (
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
          </div>
        </section>

        <VoucherGallery images={data?.carousel_images} />
        <section className="bg-white">
          <div
            className="text-gray-800 text-[18px] px-4 sm:px-6 py-6 leading-relaxed border border-gray-200 rounded-lg p-2"
            dangerouslySetInnerHTML={{ __html: data?.description }}
          />

          <Promotion packageCode={voucherData?.package_code} />
          <PartnerHotels
            dealsId={data?.deals_id}
            hotelIds={data?.hotel_id}
            hotelInfo={data?.hotel_info?.title}
          />
          <ActivitySection activities={data.activities} />
          {/* Add Commnet */}
          <Fetchoucher packageCode={voucherData?.package_code} />
          <VoucherSteps />
          <AdditionalInfo additionalInfo={data?.additional_information} />
        </section>
      </div>

      <StickyVoucherCTA
        show={showStickyCTA}
        price={
          data?.selling_price ? Number(data.selling_price).toFixed(0) : null
        }
        isLoading={isButtonStickyLoading}
        onClick={handleVoucherStickyButtonClick}
      />
    </main>
  );
}
