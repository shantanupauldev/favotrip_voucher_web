"use client";

import Image from "next/image";
import {useEffect} from 'react'
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import CheckoutForm from "./CheckoutForm";
import CheckoutSkeleton from "@/components/Constant/CheckoutSkeleton";
import { fetchVoucherBySlug } from "@/services/sendAllToPackage";
import { getDeviceInfo } from "@/utils/deviceInfo";
import { writeLog } from "@/utils/logger";

export default function Checkout({ decoded }) {
  const router = useRouter();
    const searchParams = useSearchParams();

  const { data, isLoading, isError } = useQuery({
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
        writeLog("User Device Info on checkout page:", { device });
      };
  
      logDevice();
  
      writeLog("Checkout Page UTM", {
        checkoutSlug: decoded,
        page: "checkout/[slug]",
        utm,
        source: Object.fromEntries(searchParams),
      });
    }, [decoded, searchParams]);
  

  if (isLoading) return <CheckoutSkeleton />;
  if (isError || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Er ging iets mis bij het laden van de checkout.
      </div>
    );
  }



  return (
    <main className="bg-gray-50 min-h-screen max-w-360 mx-auto py-10 sm:py-28">
      <div className="max-w-360 space-y-8 px-4 sm:px-7 py-6 lg:hidden block">
        <h1 className="text-2xl sm:text-[1.7rem] font-semibold text-black">
          Voucher bestellen
        </h1>
        <p className="text-sm sm:text-base text-black">
          Na betaling ontvang je je persoonlijke vouchercode per e-mail. Alleen
          met deze code kun je deze aanbieding boeken.
        </p>
      </div>
      <div className="mx-auto px-4 flex flex-col-reverse lg:flex-row gap-10">
        <div className="flex-1">
          <CheckoutForm data={data} decodedSlug={decoded} totalprice ={(Number(data?.selling_price) || 0).toFixed(2)}/>
        </div>

        {/* RIGHT SIDE: SUMMARY PANEL */}
        <div className="w-full lg:w-[400px] xl:w-[550px] space-y-5 pt-0 lg:pt-0">
          <div
            onClick={() => router.push(`/vouchers/${decoded}`)}
            className="border border-gray-200 bg-white h-28 sm:h-32 px-4 sm:px-6 flex gap-4 items-center rounded-lg shadow-sm cursor-pointer hover:bg-gray-50 transition"
          >
            <Image
              src={
                data?.deals_img
                  ? `${process.env.NEXT_PUBLIC_BASE_IMG_URL}${data.deals_img}`
                  : "/wellness-banner.jpg"
              }
              width={600}
              height={400}
              unoptimized
              priority
              alt={data?.title || "Voucher Image"}
              className="w-[30%] sm:w-[32%] h-[80%] sm:h-[65%] object-cover rounded"
            />

            <h3 className="text-base sm:text-[18px] font-semibold text-gray-900 leading-snug">
              {data?.title}
            </h3>
          </div>
          <div className="border border-gray-200 bg-white p-6 rounded-lg shadow-sm">
            <div
              className="receipt-box"
              dangerouslySetInnerHTML={{ __html: data?.receipt_content }}
            />
            <div>
              <div className="flex justify-between font-semibold text-[15px] text-[#030728]">
                <span>Totaal</span>
                <span>€ {(Number(data?.selling_price) || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div className="bg-white border border-gray-300 p-6 rounded-lg shadow-sm hidden md:block">
            <p className="text-[14px] text-gray-600 text-center mb-6">
              Boek met garantie en betaal veilig
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 px-0 sm:px-4">
              {[
                ["/mastercard.webp", "MasterCard"],
                ["/visa.png", "Visa"],
                ["/paypal.svg", "PayPal"],
                ["/ideal-payment.webp", "iDEAL"],
              ].map(([src, alt]) => (
                <Image
                  key={alt}
                  src={src}
                  alt={alt}
                  width={52}
                  height={552}
                  priority={false}
                  className="w-10 h-10 sm:w-14 sm:h-14 object-contain opacity-90"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
