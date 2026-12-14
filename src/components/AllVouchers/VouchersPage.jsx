"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useVouchers } from "@/hooks/useVouchers";
import { IoCloseSharp, IoLocationOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { HiMiniArrowsUpDown } from "react-icons/hi2";
import { writeLog } from "@/utils/logger";
import { IoFilterSharp } from "react-icons/io5";
import HeroVouchers from "./HeroVouchers";
import {
  FiltersSkeleton,
  HeroVouchersSkeleton,
  Skeleton,
  VoucherCardSkeleton,
} from "../Constant/VoucherCardSkeleton";

const IMAGE_URL = process.env.NEXT_PUBLIC_BASE_IMG_URL;

export default function VouchersPage() {
  // Separate states for MOBILE and ACCORDION
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [destinationOpen, setDestinationOpen] = useState(true);
  const [selectedHotels, setSelectedHotels] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const [sortBy, setSortBy] = useState("recommended");

  const router = useRouter();
  const { data, isLoading, isError } = useVouchers();
  const vouchers = data ?? [];

  if (isLoading) {
    return (
      <div>
        <HeroVouchersSkeleton />

        <div className="w-full min-h-screen bg-white flex flex-col lg:flex-row gap-6 lg:gap-10 px-4 lg:px-12 py-6 lg:py-10">
          {/* FILTERS (desktop only) */}
          <FiltersSkeleton />

          {/* CARDS */}
          <main className="flex-1">
            {/* Header skeleton */}
            <div className="flex justify-between mb-6">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-10 w-48" />
            </div>

            {Array.from({ length: 5 }).map((_, i) => (
              <VoucherCardSkeleton key={i} />
            ))}
          </main>
        </div>
      </div>
    );
  }

  if (isError) return <div>Something went wrong. please try again later</div>;

  const sortAZ = (a, b) => a.localeCompare(b, "en", { sensitivity: "base" });

  const hotels = [...new Set(vouchers.map((v) => v.country).filter(Boolean))];
  const sortedHotels = [...hotels].sort(sortAZ);
  const cities = [
    ...new Set(
      vouchers
        .map((v) => v.state)
        .filter(
          (v) =>
            v &&
            typeof v === "string" &&
            !["null", "undefined"].includes(v.toLowerCase())
        )
    ),
  ];
  const sortedCities = [...cities].sort(sortAZ);
  // const categories = [...new Set(vouchers.flatMap((v) => v.category_ids))];
  // const sortedCategories = [...categories]
  //   .filter((cat) => vouchers.some((v) => v.category_ids.includes(cat)))
  //   .sort(sortAZ);

  const allowedCategoryKeys = ["voucher", "wellness"];

  const sortedCategories = allowedCategoryKeys
    .filter((cat) => vouchers.some((v) => v.category_ids?.includes(cat)))
    .sort(sortAZ);

  const sortedVouchers = [...vouchers].sort((a, b) => {
    if (sortBy === "lowest") return a.selling_price - b.selling_price;
    if (sortBy === "highest_discount") return b.discount - a.discount;
    return 0;
  });

  const filtered = sortedVouchers.filter((v) => {
    const matchHotel =
      selectedHotels.length === 0 || selectedHotels.includes(v.country);
    const matchCity =
      selectedCities.length === 0 || selectedCities.includes(v.state);
    const matchCategory =
      selectedCategories.length === 0 ||
      v.category_ids.some((c) => selectedCategories.includes(c));

    return matchHotel && matchCity && matchCategory;
  });

  const checkboxClass =
    "checkbox-light h-4 w-4 rounded border border-gray-300 bg-white text-[#0A8DE9] accent-[#0A8DE9] dark:bg-white dark:border-gray-300";

  return (
    <div>
      <HeroVouchers />
      <div className="w-full min-h-screen bg-white flex flex-col lg:flex-row gap-6 lg:gap-10 px-4 lg:px-12 py-6 lg:py-10 relative">
        <aside
          className={`
    bg-white lg:bg-transparent z-40
    lg:static fixed bottom-0 left-0 w-full lg:w-72 h-[80vh]
    shadow-xl lg:shadow-none
    transform transition-transform duration-300
    ${mobileFiltersOpen ? "translate-y-0" : "translate-y-full lg:translate-y-0"}
    flex flex-col
  `}
        >
          {/* ---------- HEADER ---------- */}
          <div className="flex justify-between items-center lg:hidden px-6 py-6 my-2 border-b border-gray-400">
            <h2 className="text-xl font-semibold text-black">Filters</h2>
            <IoCloseSharp
              size={20}
              className="text-gray-600 cursor-pointer"
              onClick={() => setMobileFiltersOpen(false)}
            />
          </div>

          <h2 className="text-3xl font-semibold mb-6 hidden lg:block px-6 text-black">
            Filters
          </h2>

          {/* ---------- SCROLLABLE CONTENT ---------- */}
          <div className="flex-1 overflow-y-auto px-6 pb-6 text-black">
            {/* DESTINATION SECTION */}
            <div className=" pb-5">
              <button
                onClick={() => setDestinationOpen(!destinationOpen)}
                className="flex items-center justify-between w-full text-left font-semibold text-lg"
              >
                Bestemming
                <ChevronDown
                  className={`transition-transform ${
                    destinationOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {destinationOpen && (
                <div className="mt-4 space-y-6 text-sm">
                  {/* Hotels */}
                  <div>
                    <p className="font-semibold mb-2">Hotel</p>
                    {sortedHotels.map((hotel) => (
                      <label
                        key={hotel}
                        className="flex items-center justify-between mb-1"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className={checkboxClass}
                            checked={selectedHotels.includes(hotel)}
                            onChange={() =>
                              setSelectedHotels((prev) =>
                                prev.includes(hotel)
                                  ? prev.filter((h) => h !== hotel)
                                  : [...prev, hotel]
                              )
                            }
                          />
                          {hotel}
                        </div>
                        <span className="text-gray-500">
                          ({vouchers.filter((v) => v.country === hotel).length})
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Cities */}
                  <div>
                    <p className="font-semibold mb-2">Plaats</p>
                    {sortedCities.map((city) => (
                      <label
                        key={city}
                        className="flex items-center justify-between mb-1"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className={checkboxClass}
                            checked={selectedCities.includes(city)}
                            onChange={() =>
                              setSelectedCities((prev) =>
                                prev.includes(city)
                                  ? prev.filter((c) => c !== city)
                                  : [...prev, city]
                              )
                            }
                          />
                          {city}
                        </div>
                        <span className="text-gray-500">
                          ({vouchers.filter((v) => v.state === city).length})
                        </span>
                      </label>
                    ))}
                  </div>

                   {/* CATEGORIES */}
            <div className="pt-5">
              <p className="font-semibold mb-2">Categorieën</p>

              {sortedCategories.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center justify-between mb-1 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className={checkboxClass}
                      checked={selectedCategories.includes(cat)}
                      onChange={() =>
                        setSelectedCategories((prev) =>
                          prev.includes(cat)
                            ? prev.filter((c) => c !== cat)
                            : [...prev, cat]
                        )
                      }
                    />
                    {cat}
                  </div>

                  <span className="text-gray-500">
                    (
                    {
                      vouchers.filter((v) => v.category_ids.includes(cat))
                        .length
                    }
                    )
                  </span>
                </label>
              ))}
            </div>
                </div>
              )}
            </div>

           
          </div>

          <div className="border-t border-gray-400 shadow px-6 py-4 flex gap-3 bg-white sm:hidden ">
            <button
              className="flex-1 text-[#0A8DE9] py-2 rounded-md font-semibold "
              onClick={() => {
                setSelectedHotels([]);
                setSelectedCities([]);
                setSelectedCategories([]);
              }}
            >
              Verwijder alle filters
            </button>

            <button
              className="flex-1 bg-[#0A8DE9] text-white py-4 rounded-md font-semibold "
              onClick={() => setMobileFiltersOpen(false)}
            >
              Toepassen
            </button>
          </div>
        </aside>

        {/* Right side */}
        <main className="flex-1 mt-4 lg:mt-0">
          <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between mb-6 gap-4">
            {/* LEFT: COUNT */}
            <h2 className="text-xl lg:text-2xl font-bold text-[#000000]">
              {filtered.length} aanbieding(en)
            </h2>

            {/* RIGHT: FILTER + SORT */}
            <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
              {/* Mobile filter button */}
              <button
                className="lg:hidden bg-[#0A8DE9] text-white px-4 py-2 flex items-center gap-2 rounded"
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              >
                <IoFilterSharp />
                Filters
              </button>

              {/* Sort */}
              <div className="relative text-black">
                <HiMiniArrowsUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sm:px-20 px-12 py-3 text-sm rounded-md bg-gray-100 cursor-pointer"
                >
                  <option value="recommended">Aanbevolen</option>
                  <option value="lowest">Laagste prijs</option>
                  <option value="highest_discount">Hoogste korting</option>
                </select>
              </div>
            </div>
          </div>

          {/* cards */}
          {[...filtered].reverse().map((v,index) => (
            <div
            key={`${v.id}-${index}`}
              onClick={() => {
                writeLog(
                  "Vouchers Landing Page >>> User on voucher landing page",
                  {

                    voucherName: v.name,
                  }
                );
                router.push(`/vouchers/${v.name}`);
              }}
              className="shadow-lg border border-gray-50 rounded-2xl flex flex-col lg:flex-row mb-8 cursor-pointer bg-white overflow-hidden"
            >
              <div className="relative w-full lg:w-100 lg:h-[260px]">
                <Image
                  src={`${IMAGE_URL}${v.deals_img}`}
                  alt={v.title}
                  width={500}
                  height={500}
                  className="object-cover sm:h-full sm:w-full"
                />
              </div>

              <div className="p-2 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex justify-between my-2">
                    <div className="flex gap-3 text-gray-600">
                      <Image
                        src="/bed-icon.svg"
                        height={10}
                        width={10}
                        alt="bed"
                        className="w-5"
                      />
                      <span className="text-black">+</span>
                      <Image
                        src="/ticket-icon.svg"
                        height={10}
                        width={10}
                        alt="ticket"
                        className="w-5"
                      />
                    </div>

                    <div className="bg-[#0A8DE9] text-white px-3 py-2 rounded-md flex items-center gap-2 text-xs sm:hidden">
                      <Image
                        src="/ticket-white.svg"
                        alt="ticket"
                        width={30}
                        height={20}
                        className="w-4 h-4"
                      />
                      <span className="text-[#FFFFFF] font-bold">Voucher</span>
                    </div>
                  </div>

                  <h3 className="text-[15px] lg:text-[16px] font-semibold leading-tight text-black">
                    {v.title}
                  </h3>

                  {(() => {
                    const location = [v.country, v.state].filter(
                      (v) =>
                        v &&
                        typeof v === "string" &&
                        !["null", "undefined"].includes(v.toLowerCase())
                    );

                    return (
                      location.length > 0 && (
                        <p className="text-gray-500 mt-1 flex items-center gap-1 text-sm">
                          <IoLocationOutline />
                          {location.join(", ")}
                        </p>
                      )
                    );
                  })()}

                  <ul className="mt-3 text-sm text-gray-700 space-y-1">
                    {v.voucher_promotion.slice(0, 4).map((p, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-green-600" />
                        <span
                          className="text-[#030728]"
                          dangerouslySetInnerHTML={{ __html: p.description }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="sm:p-4 p-2  flex flex-row lg:flex-col sm:justify-between justify-end items-end min-w-40 gap-3">
                <div className="bg-[#0A8DE9] text-white px-3 py-2 rounded-md sm:flex items-center gap-2 text-xs hidden">
                  <Image
                    src="/ticket-white.svg"
                    alt="ticket"
                    width={30}
                    height={20}
                    className="w-4 h-4"
                  />
                  <span className="text-[#FFFFFF] font-bold">Voucher</span>
                </div>

                <div className="flex flex-col items-end">
                 <div className="flex justify-end mb-1">
                  {v?.discount > 0 && (
                    <div className="bg-red-500 text-white font-semibold px-3 py-1.5 rounded-md text-sm w-fit">
                      -{v.discount}%
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-[#4A4A69] text-xs">Vandaag voor:</p>
                  <p className="text-xl font-semibold text-[#030728]">
                    € {v.selling_price},-
                  </p>
                  <p className="text-[#4A4A69] text-xs">2 Personen</p>
                </div>
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
