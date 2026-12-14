"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useVoucherStore } from "@/store/useVoucherStore";
import { writeLog } from "@/utils/logger";

export default function ThankYou({ redirectStatus }) {
  const router = useRouter();

  const {
    voucherName,
    voucherImage,
    validFrom,
    validUntil,
    email,
    paxName,
    clearVoucherData,
  } = useVoucherStore();

  const isSuccess = redirectStatus === "succeeded";
  useEffect(() => {
    if (!isSuccess && voucherName) {
      router.replace(`/check-out/${voucherName}`);
    }
  }, [isSuccess, voucherName, router]);
  useEffect(() => {
    if (!isSuccess || !voucherName) return;

    writeLog("Thank You Page Viewed – Payment Success", {
      voucherName,
      email,
      paxName,
      validFrom,
      validUntil,
      page: "Thank You Page",
    });

    const origin = typeof window !== "undefined" ? window.location.origin : "";

    const isStaging =
      origin.includes("staging-vouchers.favotrip.nl") ||
      origin.includes("localhost");

    if (!isStaging) return;

    (async () => {
      try {
        const res = await fetch("/api/checkout/complete");

        toast.success("Voucher is naar uw post verzonden");

        writeLog("Voucher Finalized Successfully", {
          status: res.status,
          voucherName,
          email,
        });
      } catch (err) {
        toast.error("Finalisatie mislukt");

        writeLog("Voucher Finalization Failed", {
          error: String(err),
          voucherName,
          email,
        });
      }
    })();
  }, [isSuccess, voucherName, email, paxName, validFrom, validUntil]);

  if (!isSuccess) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-[#f9fbff] to-[#eef3ff] p-4 sm:p-6">
      <div className="w-full max-w-sm sm:max-w-md bg-white shadow-lg rounded-2xl p-6 sm:p-8 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-3">
          <Image
            src="/favotrip-logo.svg"
            alt="Favotrip Logo"
            width={184}
            height={44}
            loading="eager"
            className="
               w-[110px] h-[26.36px]  /* mobile */
               sm:w-[110px] sm:h-[26.36px] /* tablet */
               lg:w-[184px] lg:h-[43.64px] /* laptop */
             "
          />
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#4388FF] mb-4">
          Bedankt!
        </h1>
        <div className="relative w-full h-40 sm:h-[200px]">
          <Image
            src={voucherImage || "/hero.jpg"}
            alt="Voucher"
            fill
            loading="eager"
            sizes="(max-width: 640px) 100vw, 400px"
            className="object-cover"
          />
        </div>

        <div className="text-gray-700 text-sm sm:text-base space-y-3 mb-6">
          {voucherName && (
            <p>
              <span className="font-semibold">Voucher:</span> {voucherName}
            </p>
          )}

          {(paxName || email) && (
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              {paxName && (
                <div>
                  <span className="font-semibold">Naam:</span>
                  <div>{paxName}</div>
                </div>
              )}
              {email && (
                <div>
                  <span className="font-semibold">Email:</span>
                  <div>{email}</div>
                </div>
              )}
            </div>
          )}

          {(validFrom || validUntil) && (
            <div className="space-y-2">
              {validFrom && (
                <p>
                  <span className="font-semibold">Geldig vanaf:</span>{" "}
                  {validFrom}
                </p>
              )}
              {validUntil && (
                <p>
                  <span className="font-semibold">Geldig t/m:</span>{" "}
                  {validUntil}
                </p>
              )}
            </div>
          )}
        </div>
        <Link
          href="/"
          onClick={() => {
            writeLog("Exit Thank You Page", {
              voucherName,
              page: "Thank You",
            });
            clearVoucherData();
          }}
          className="inline-block w-full sm:w-auto bg-[#4388FF] text-white font-semibold rounded-full px-6 py-3 sm:py-2 shadow-md hover:bg-[#3770d3] transition"
        >
          Ga Naar Home
        </Link>
      </div>
    </div>
  );
}
