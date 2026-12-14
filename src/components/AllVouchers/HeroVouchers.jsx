import Image from "next/image";

export default function HeroVouchers() {
  return (
    <section className="relative h-[580px]  flex items-center overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <Image
        src="/voucher-hero-image.png"
        alt="Voucher background"
        fill
        priority
        className="object-cover object-center"
      />

      {/* BLUR + GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-md z-0" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto md:px-40 sm:py-20">
        <div className="flex gap-20 sm:justify-between sm:items-center">
          {/* LEFT IMAGE CARD */}
          <div className="hidden md:flex items-center">
            <div className="w-[300px] h-[300px] overflow-hidden bg-white/90">
              <Image
                src="/voucher-hero-image.png"
                alt="Gift card"
                width={300}
                height={300}
                sizes="300px"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* RIGHT TEXT */}
          <div className="px-4 text-start md:text-left">
            <h1 className="mb-6 text-3xl md:text-4xl font-extrabold text-black">
              Voucher & cadeaubon
            </h1>

            <p className="mb-5 text-[16px] leading-relaxed text-black">
              Ben je klaar voor een heerlijk weekendje weg, maar weet je nog
              niet precies wanneer? Of ben je op zoek naar een origineel cadeau?
              Bestel nu een Favotrip-waardebon en profiteer van hoge kortingen
              op onze reisaanbiedingen! Met deze voucher heb je 12 maanden de
              tijd om je reis te boeken en tijdens die periode te genieten van
              aantrekkelijke ervaring via Favotrip!
            </p>

            <p className="text-[16px] leading-relaxed text-black">
              Hoe werkt het? Koop een voucher, ontvang je persoonlijke code per
              e-mail en boek je reis met de code en geniet!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
