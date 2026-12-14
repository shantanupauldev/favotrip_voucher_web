"use client";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { useForm } from "react-hook-form";
import { z } from "zod";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useVoucherStore } from "@/store/useVoucherStore";
import { useCheckoutForm } from "@/hooks/useCheckoutForm";
import { useVoucherCode } from "@/hooks/useVoucherCode";
import { usePreVoucherTransaction } from "@/hooks/usePreVoucherTransaction";
import { useCreatePaymentIntent } from "@/hooks/useCreatePaymentIntent";
import { useSaveCheckoutForm } from "@/hooks/useSaveCheckoutFrom";
import { handleStripePayment } from "@/utils/stripePaymentHandlers";

import { writeLog } from "@/utils/logger";
import Image from "next/image";

// VALIDATION
const checkoutSchema = z.object({
  firstName: z
    .string()
    .min(2, "Voornaam is verplicht.")
    .regex(/^[A-Za-zÀ-ÿ\s'-]+$/, "Alleen letters toegestaan."),
  lastName: z
    .string()
    .min(2, "Achternaam is verplicht.")
    .regex(/^[A-Za-zÀ-ÿ\s'-]+$/, "Alleen letters toegestaan."),
  email: z.string().email("Ongeldig e-mailadres."),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: "Je moet akkoord gaan met de voorwaarden." }),
  }),
});

export default function CheckoutForm({ data, decodedSlug, totalprice }) {
  const stripe = useStripe();
  const elements = useElements();

  const { formData, setFormValue } = useCheckoutForm();
  const setVoucherData = useVoucherStore((s) => s.setVoucherData);

  const { mutateAsync: getVoucherCode } = useVoucherCode();
  const { mutateAsync: logPreTransaction } = usePreVoucherTransaction();
  const { mutateAsync: createIntent } = useCreatePaymentIntent();
  const { mutateAsync: saveCheckoutSession } = useSaveCheckoutForm();

  const [selectedMethod, setSelectedMethod] = useState("ideal");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: formData,
  });

  useEffect(() => {
    if (formData) reset(formData);
  }, [formData, reset]);

  // SUBMIT FORM
  const onSubmit = async (formData) => {
    if (!stripe || !elements) {
      toast.error("Betaalmodule niet beschikbaar");
      return;
    }

    if (selectedMethod === "creditcard") {
      const card = elements.getElement(CardElement);
      if (!card || !card._complete) {
        toast.error("Vul je creditcardgegevens volledig in.");
        return;
      }
    }

    setLoading(true);

    try {
      writeLog("Checkout Started: User Details>>", {
        voucher_id: data?.voucher_id,
        method: selectedMethod,
        email: formData.email,
        name: `${formData.firstName} ${formData.lastName}`,
      });
      /* STEP 1 — Voucher Code */
      const { code } = await getVoucherCode(data.voucher_id);

      writeLog("Voucher Code Received From Checkout Page:", {
        ok: !!code,
        voucher_id: data.voucher_id,
        code,
      });

      if (!code) throw new Error("Voucher niet beschikbaar");

      /* Save voucher context */
      setVoucherData({
        validFrom: data.valid_from,
        validUntil: data.valid_until,
        voucherName: decodedSlug || data.title,
        voucherImage: data.deals_img
          ? `${process.env.NEXT_PUBLIC_BASE_IMG_URL}${data.deals_img}`
          : "",
        email: formData.email,
        paxName: `${formData.firstName} ${formData.lastName}`,
      });

      /* Redis save */
      await saveCheckoutSession({
        voucher: {
          data,
          code,
          price: data.selling_price,
          valid_from: data.valid_from,
          valid_until: data.valid_until,
        },
        pax: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
        },
      });

      writeLog("Checkout Session Saved (Redis).Radis is working>>", {
        voucher_id: data.voucher_id,
        email: formData.email,
      });

      /* STEP 2 — Pre transaction */
      await logPreTransaction({
        amount: Number(data.selling_price) || 0,
        campaign_name: data.name || "",
        code,
        deals_id: data.deals_id,
        email: formData.email,
        pax_name: `${formData.firstName} ${formData.lastName}`,
        payment_date: dayjs().format("YYYY-MM-DD"),
        valid_from: data.valid_from,
        valid_until: data.valid_until,
        voucher_id: data.voucher_id,
      });

      writeLog("Checkout Page : Pre Transaction Details>>", {
        voucher_id: data.voucher_id,
        amount: data.selling_price,
        email: formData.email,
      });
      /* STEP 3 — Payment Intent */
      const paymentMethod =
        selectedMethod === "creditcard" ? "card" : selectedMethod;
      const { clientSecret } = await createIntent({
        amount: Math.round(Number(data.selling_price) * 100),
        currency: "eur",
        email: formData.email,
        paymentMethod,
        reservationNumber: code,
        voucherCode: code,
      });

      writeLog(
        "Payment Intent Created:Payment working Fine in Checkout page>>",
        {
          ok: !!clientSecret,
          method: paymentMethod,
          voucher_id: data.voucher_id,
        }
      );

      if (!clientSecret) throw new Error("Geen client_secret ontvangen");

      const origin = window.location.origin;

      /* STEP 4 — Stripe */
      writeLog("Checkout Page : Stripe Payment Dispatched>>", {
        method: paymentMethod,
        voucher_id: data.voucher_id,
        redirect: `${origin}/thank-you`,
      });

      await handleStripePayment({
        stripe,
        elements,
        paymentMethod,
        clientSecret,
        billingDetails: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
        },
        redirectUrl: `${origin}/thank-you`,
        fallbackUrl: `${origin}/vouchers/${decodedSlug}`,
      });
    } catch (err) {
      writeLog("Checkout Failed Error>>", {
        error: err?.message,
        voucher_id: data?.voucher_id,
        method: selectedMethod,
        email: formData.email,
      });
      toast.error(err.message || "Er is een fout opgetreden.");
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: "ideal", label: "iDEAL", icon: "/ideal-payment.webp" },
    { id: "creditcard", label: "Creditcard", icon: "/payment-icon-credit.svg" },
    { id: "bancontact", label: "Bancontact", icon: "/apm/bancontact.svg" },
    { id: "klarna", label: "Klarna", icon: "/apm/klarna.svg" },
    { id: "paypal", label: "PayPal", icon: "/payment-icon-paypal.svg" },
  ];

  return (
    <div className="space-y-5 sm:px-4 pb-20 max-w-2xl mx-auto">
      {/* HEADER (desktop only) */}
      <div className="max-w-360 space-y-8 hidden sm:block text-black">
        <h1 className="text-[1.7rem] font-semibold">Voucher bestellen</h1>
        <p>
          Na betaling ontvang je je persoonlijke vouchercode per e-mail. Alleen
          met deze code kun je deze aanbieding boeken.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* BASIC FIELDS */}
        {[
          { id: "firstName", label: "Voornaam" },
          { id: "lastName", label: "Achternaam" },
          { id: "email", label: "E-mailadres" },
        ].map(({ id, label }) => (
          <div key={id}>
            <label className="block text-[18px] font-bold mb-1 text-black">
              {label}
            </label>

            <input
              {...register(id)}
              onChange={(e) => setFormValue(id, e.target.value)}
              className="input w-full text-sm rounded-md bg-white text-gray-900 border border-black"
            />

            {errors[id] && (
              <p className="text-red-500 text-xs mt-1">{errors[id]?.message}</p>
            )}
          </div>
        ))}

        {/* TERMS */}
        <div className="flex items-center gap-2 border border-gray-300 py-3 px-4 bg-white rounded-lg">
          <label className="flex items-center relative">
            <input
              type="checkbox"
              {...register("termsAccepted")}
              onChange={(e) => setFormValue("termsAccepted", e.target.checked)}
              className="peer appearance-none h-5 w-8 sm:w-5 sm:h-5 rounded border border-gray-400 bg-white cursor-pointer"
            />

            <span className="pointer-events-none absolute w-5 h-5 flex items-center justify-center peer-checked:before:content-['✓'] peer-checked:before:text-blue-600 peer-checked:before:text-lg" />

            <p className="ml-7 text-[18px] sm:text-[16px] text-gray-700 leading-tight">
              Ja, ik ga akkoord met de algemene voorwaarden.
            </p>
          </label>
        </div>

        {errors.termsAccepted && (
          <p className="text-red-500 text-xs">{errors.termsAccepted.message}</p>
        )}

        {/* PAYMENT METHODS */}
        <div className="mt-8">
          <h3 className="text-[1.4rem] sm:text-[1.7rem] font-semibold text-gray-900 mb-5">
            Kies je betaalmethode
          </h3>

          {/* MOBILE */}
          <div className="flex flex-col gap-3 sm:hidden">
            {paymentMethods.map((m) => {
              const active = selectedMethod === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                    active
                      ? "border-blue-500 bg-blue-50 shadow-[0_0_0_2px_rgba(59,130,246,0.3)]"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <img src={m.icon} className="w-10 h-10 object-contain" />
                  <span className="text-[16px] font-medium text-gray-900">
                    {m.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* DESKTOP */}
          <div className="hidden sm:flex flex-wrap gap-4">
            {paymentMethods.map((m) => {
              const active = selectedMethod === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id)}
                  className={`w-[130px] h-[120px] flex flex-col items-center justify-center gap-3 rounded-xl border shadow-sm cursor-pointer transition-all ${
                    active
                      ? "border-blue-500 bg-blue-50 shadow-[0_0_0_3px_rgba(59,130,246,0.25)]"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <Image
                    src={m.icon}
                    alt={m.label}
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain"
                    priority={false}
                  />
                  <span className="text-[14px] font-medium text-gray-800">
                    {m.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* CARD INPUT */}
          {selectedMethod === "creditcard" && (
            <div className="mt-4 border border-gray-300 rounded-md p-3">
              <CardElement
                options={{
                  style: {
                    base: { fontSize: "16px", color: "#333" },
                    invalid: { color: "#e5424d" },
                  },
                }}
              />
            </div>
          )}
        </div>

        {/* SUBMIT BUTTON */}
        <div className="fixed bottom-0 left-0 right-0 bg-white z-20 border-t border-gray-200">
          <div className="px-4 py-3 sm:px-6 max-w-7xl mx-auto">
            {/* Mobile */}
            <div className="flex items-center justify-between gap-3 lg:hidden">
              {/* Price */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0 font-semibold text-[#030728] min-w-0">
                <span className="text-xs text-[#4A4A69] shrink-0">Voor:</span>

                <span className="text-lg shrink-0 whitespace-nowrap">
                  € {totalprice}
                </span>

                <span className="text-xs text-[#4A4A69] whitespace-nowrap">
                  per 2 personen
                </span>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className={`shrink-0 min-w-[120px] px-5 py-3 rounded-lg font-semibold text-white shadow-md bg-gradient-to-r from-[#FF7B00] to-[#FF5500] ${
                  loading
                    ? "opacity-70 cursor-not-allowed"
                    : "active:scale-[0.98]"
                }`}
              >
                {loading ? (
                  <span className="loading loading-spinner text-warning" />
                ) : (
                  "Betaal nu"
                )}
              </button>
            </div>
            {/* Laptop / Desktop */}
            <div className="hidden lg:grid grid-cols-3 items-center">
              {/* Left: Price */}
              <div className="flex items-center gap-2 font-semibold text-[#030728]">
                <span className="text-xs text-[#4A4A69]">Voor:</span>
                <span className="text-lg">€ {totalprice}</span>
                <span className="text-xs text-[#4A4A69]">per 2 personen</span>
              </div>

              {/* Center: Button */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className={`min-w-[220px] px-8 py-4 rounded-lg font-semibold text-white shadow-md transition bg-gradient-to-r from-[#FF7B00] to-[#FF5500] ${
                    loading
                      ? "opacity-70 cursor-not-allowed"
                      : "hover:scale-[1.02]"
                  }`}
                >
                  {loading ? (
                    <span className="loading loading-spinner text-warning" />
                  ) : (
                    "Betaal nu"
                  )}
                </button>
              </div>

              {/* Right spacer (intentional empty column) */}
              <div />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
