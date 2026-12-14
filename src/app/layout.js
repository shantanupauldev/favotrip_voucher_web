import { Inter } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import "@fontsource-variable/inter";
import { Toaster } from "react-hot-toast";
import Script from "next/script";

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Favotrip | Voucher",
  description:
    "Voucher — Beveiligde hotelvoucher-afrekenpagina van Favotrip, jouw partner in unieke reiservaringen.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <head>
        {/* ---------- Google Tag Manager ---------- */}
        <Script id="gtm" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MDFGTWTW');
          `}
        </Script>
        {/* ---------- End Google Tag Manager ---------- */}
      </head>

      <body className={`${inter.className} antialiased bg-white dark:bg-white`}>
        {/* ---------- Google Tag Manager (noscript) ---------- */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MDFGTWTW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* ---------- End Google Tag Manager (noscript) ---------- */}

        {/* ---------- Microsoft Clarity ---------- */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "seogjdhupx");
          `}
        </Script>

        <Toaster position="top-right" reverseOrder={false} />
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
