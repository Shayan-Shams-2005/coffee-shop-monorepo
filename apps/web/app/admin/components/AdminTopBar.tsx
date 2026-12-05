
"use client";

import Link from "next/link";
import { Bell, Menu, Coffee } from "lucide-react";

import { ThemeCoffeeToggle } from "../../../components/ThemeCoffeeToggle";
import { AuthButton } from "../../../components/layout/header/AuthButton";

export function AdminTopBar() {
  return (
    <header
      className="h-[76px] sticky top-0 z-40 bg-white/95 dark:bg-[#1A0F0C]/95 backdrop-blur-md border-b border-[#E3C3A4]/50 dark:border-[#3c2317] flex items-center justify-between px-4 sm:px-6 lg:px-8 transition-colors"
      dir="rtl"
    >
      {/* Right Side */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          aria-label="باز کردن منو"
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-[#5C4033] dark:text-[#EAE0D5] hover:bg-[#E3C3A4]/20 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Admin Logo */}
        <Link
          href="/admin"
          className="group flex items-center gap-3 cursor-pointer"
        >
          <Coffee
            className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 text-[#C68E58] transition-colors group-hover:text-[#D9A477]"
            strokeWidth={2}
          />

          <span className="text-lg sm:text-xl font-black text-[#3D2616] dark:text-white group-hover:text-[#A96F43] dark:group-hover:text-[#D9A477] transition-colors whitespace-nowrap">
            پنل مدیریت نئو کافه
          </span>
        </Link>
      </div>

      {/* Left Side */}
      <div className="flex items-center gap-2 sm:gap-4" dir="ltr">
        {/* Notifications */}
        <button
          type="button"
          aria-label="اعلان‌ها"
          className="relative w-10 h-10 flex items-center justify-center rounded-xl text-[#7A6251] dark:text-[#C7B5A5] hover:bg-[#E3C3A4]/20 dark:hover:bg-white/10 transition-colors cursor-pointer"
        >
          <Bell className="w-[19px] h-[19px]" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D95D39] ring-2 ring-white dark:ring-[#1A0F0C]" />
        </button>

        {/* Theme Toggle */}
        <div className="flex items-center justify-center [&_button]:cursor-pointer">
          <ThemeCoffeeToggle />
        </div>

        <div className="hidden sm:block w-px h-8 bg-[#E3C3A4]/50 dark:bg-[#493023]" />

        {/* Shared Account Button */}
        <AuthButton />
      </div>
    </header>
  );
}
