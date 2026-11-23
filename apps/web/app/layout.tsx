
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazirmatn",
});

export const metadata: Metadata = {
  title: "نئو کافه | فروشگاه تخصصی قهوه",
  description: "خرید بهترین دانه‌های قهوه اسپرسو و ابزار دم‌آوری",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body
        className="
          flex
          min-h-screen
          w-full
          min-w-0
          flex-col
          font-sans
          antialiased
          bg-[#FCF9F5]
          text-[#2C1E16]
          dark:bg-[#1A1412]
          dark:text-[#E3C3A4]
          transition-colors
          duration-300
        "
      >
        <Providers
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          {children}
        </Providers>
      </body>
    </html>
  );
}
