"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { subscribeToNewsletter } from "@/services/newsletterService";
import Image from "next/image";

const Footer = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Newsletter Submit
  const onSubmit = async (data) => {
    const response = await subscribeToNewsletter(data.email);

    if (response.success) {
      toast.success("Subscribed successfully!");
      reset();
    } else {
      toast.error(response.message);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#f3f4f6] p-6 sm:px-20 sm:py-10">
      {/* PAYMENT SECTION TOP */}
      <div className="flex flex-col sm:flex-row items-center w-full pb-10">
        <div className="hidden sm:flex flex-1"></div>

        <div className="sm:flex justify-center sm:w-[200px] my-6 sm:my-0 hidden">
          <div className="h-px sm:h-24 sm:w-px w-40 bg-[#D8D8D8]"></div>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center space-y-3 text-center">
          <p className="text-[#6E6E6E] text-[14px] font-semibold">
            Veilig betaling
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            {["ideal-payment.webp", "mastercard.webp","klarna.png","bancontact.png", "payment-icon-paypal.svg"].map((img, index) => (
              <Image
                key={index}
                src={`/payment_methods/${img}`}
                alt={img}
                height={30}
                width={30}
                className="w-8 h-8 object-contain"
              />
            ))}
          </div>
        </div>
      </div>

      {/* NEWSLETTER SECTION */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-16"
      >
        <div className="text-[#666666] text-sm text-center lg:text-left w-full lg:w-[400px]">
          Wil je als eerste onze reisaanbiedingen ontvangen?
          <br />
          Mis het niet en vraag ze aan!
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full lg:w-auto">
          <input
            type="email"
            placeholder="E-mailadres"
            className="h-12 w-full sm:w-[450px] border border-gray-400 p-4 outline-none rounded-sm placeholder:text-black"
            {...register("email", {
              required: "E-mailadres is verplicht",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Voer een geldig e-mailadres in",
              },
            })}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#0A8DE9] text-white px-16 py-3 rounded-sm w-full sm:w-auto disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? "Bezig..." : "Aanvragen"}
          </button>
        </div>
      </form>

      {/* MIDDLE SECTION */}
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10 lg:gap-0 mb-16">
        <div className="text-center lg:text-left">
          <img
            src="/footerlogo.png"
            alt="footer logo"
            className="mx-auto lg:mx-0"
          />
          <div className="flex gap-4 justify-center lg:justify-start mt-4">
            <img src="/Facebook.png" alt="Facebook" className="w-7" />
            <img src="/Instagram.png" alt="Instagram" className="w-7" />
          </div>
        </div>

        <div className="flex justify-end sm:gap-20 gap-2 text-center lg:text-right">
          <div className="space-y-4">
            <p className="cursor-pointer text-gray-600 font-semibold">
              <Link href='https://www.favotrip.nl/faq'>Veelgestelde vragen</Link>
            </p>

            <p className="cursor-pointer text-gray-600 font-semibold">
              <Link href="https://www.favotrip.nl/privacy-policy">Privacy en cookies</Link>
            </p>
          </div>

          <div className="space-y-4">
            <p className="cursor-pointer text-gray-600 font-semibold">
              <Link href='https://www.favotrip.nl/algemene-voorwaarden'>Algemene voorwaarden</Link>
            </p>

            <p className="cursor-pointer text-gray-600 font-semibold">
              <Link href='https://www.favotrip.nl/contact'>Contact</Link>
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER FINAL ROW */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4 text-center lg:text-left">
        <p className="text-gray-600">Favotrip</p>
        <p
          onClick={scrollToTop}
          className="text-gray-600 cursor-pointer hover:underline"
        >
          Naar boven
        </p>

        <p className="text-gray-600">©2025 Alle rechten voorbehouden</p>
        <p className="cursor-pointer text-gray-600">Beheer cookies</p>
      </div>
    </footer>
  );
};

export default Footer;
