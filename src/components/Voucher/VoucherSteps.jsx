"use client";
import React from "react";

const steps = [
  {
    number: 1,
    icon: "/icons/1.png",
    title: (
      <>
        Koop een voucher
      </>
    ),
    text: "Ontvang je gepersonaliseerde voucher per e-mail",
  },
  {
    number: 2,
    icon: "/icons/2.png",
    title: (
      <>
        Ga naar <span className="font-normal underline text-gray-600">favotrip.nl/verzilveren</span>
      </>
    ),
    text: "Vul je voucher code in en boek je reis met een vouchercode",
  },
  {
    number: 3,
    icon: "/icons/3.png",
    title: (
      <>
        Stel je reis samen
      </>
    ),
    text: "Breid je basispakket uit met onze extra opties",
  },
  {
    number: 4,
    icon: "/icons/4.png",
    title: (
      <>
        Rond je boeking af
      </>
    ),
    text: "Ontvang je boekingsbevestiging per e-mail",
  },
  {
    number: 5,
    icon: "/icons/5.png",
    title: (
      <>
        Geniet van je verblijf!
      </>
    ),
      text: "We kijken uit naar een geweldig verblijf ðŸ˜Ž",
  },
];

export default function VoucherSteps() {
  return (
    <section className="border border-gray-200 px-2 sm:px-6 rounded-xl bg-white to-blue-50">
      
      {/* Title */}
      <h2 className="text-[22px] sm:text-[1.7rem] font-semibold text-gray-900 py-4">
        Bestel en verzilver voucher
      </h2>

{/* -------------------- MOBILE LAYOUT (FINAL PERFECT MATCH) -------------------- */}
<div className="flex flex-col gap-3 sm:hidden">
  {steps.map((step, index) => (
    <div
      key={index}
      className="flex items-center gap-2 border border-gray-200 rounded-xl bg-white p-2 shadow-sm"
    >
      {/* Icon Wrapper - soft rounded square */}
      <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center">
        <img
          src={step.icon}
          alt={`step-${step.number}`}
          className="w-10 h-10"
        />
      </div>

      {/* Right Side Text */}
      <div className="flex-1">
        <h3 className="font-semibold text-gray-900 text-[18px] leading-snug mb-3">
          {step.number}. {step.title}
        </h3>

        <p className="text-[18px] text-gray-600 leading-snug">
          {step.text}
        </p>
      </div>
    </div>
  ))}
</div>




      {/* -------------------- DESKTOP GRID LAYOUT (UPDATED) -------------------- */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 my-4">
        {steps.map((step, index) => (
          <article
            key={index}
            className="flex flex-col w-full rounded-2xl bg-white shadow-sm border border-gray-200 overflow-hidden"
          >
            {/* Top pale band with icon */}
            <div className="flex items-center justify-center bg-blue-50 h-28">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-white/0">
                <div className="flex items-center justify-center w-16 h-16 rounded-full">
                  <img src={step.icon} alt={`icon-${step.number}`} className="w-15 h-15" />
                </div>
              </div>
            </div>

            {/* Middle content: number + title */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-10 py-6">
              <h3 className="font-bold text-gray-900 text-[16px] leading-snug">
                {step.number}. <span className="block">{step.title}</span>
              </h3>
            </div>

            {/* Divider + bottom muted description */}
            <div className="border-t border-gray-200 bg-white px-6 py-6 text-center">
              <p className="text-[15px] text-gray-500 leading-relaxed">
                {step.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
