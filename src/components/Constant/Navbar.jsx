"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      className="
        fixed top-0 left-0 w-full z-50 
        flex items-center bg-white 
        border-b border-gray-200 shadow-sm px-4 py-4 sm:px-8 sm:py-5 lg:px-28 lg:py-7">
      <Link href="/" aria-label="Favotrip Home" className="flex items-center">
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
      </Link>
    </nav>
  );
}
