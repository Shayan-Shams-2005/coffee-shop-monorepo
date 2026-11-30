
"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";

import { quickLinksData } from "../../config/quick-links";
import { AllCategoriesModal } from "./AllCategoriesModal";

const DEFAULT_THEME = {
  light:
    "bg-amber-50 border-amber-200 text-amber-600 group-hover:border-amber-400 group-hover:shadow-[0_4px_10px_rgba(217,119,6,0.15)]",
  dark: "dark:from-[#451A03] dark:to-[#290F02] dark:border-[#78350F] dark:text-[#FDE68A]",
  darkHover:
    "dark:group-hover:from-[#78350F] dark:group-hover:border-[#F59E0B] dark:group-hover:text-[#FEF3C7] dark:group-hover:shadow-[0_4px_12px_rgba(245,158,11,0.25)]",
  textHover: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
};

const ITEM_COLORS = [
  DEFAULT_THEME,
  {
    light:
      "bg-emerald-50 border-emerald-200 text-emerald-600 group-hover:border-emerald-400 group-hover:shadow-[0_4px_10px_rgba(16,185,129,0.15)]",
    dark: "dark:from-[#022C22] dark:to-[#011C16] dark:border-[#065F46] dark:text-[#6EE7B7]",
    darkHover:
      "dark:group-hover:from-[#064E3B] dark:group-hover:border-[#10B981] dark:group-hover:text-[#A7F3D0] dark:group-hover:shadow-[0_4px_12px_rgba(16,185,129,0.25)]",
    textHover: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    light:
      "bg-rose-50 border-rose-200 text-rose-600 group-hover:border-rose-400 group-hover:shadow-[0_4px_10px_rgba(244,63,94,0.15)]",
    dark: "dark:from-[#4C0519] dark:to-[#2B0210] dark:border-[#881337] dark:text-[#FDA4AF]",
    darkHover:
      "dark:group-hover:from-[#881337] dark:group-hover:border-[#F43F5E] dark:group-hover:text-[#FFE4E6] dark:group-hover:shadow-[0_4px_12px_rgba(244,63,94,0.25)]",
    textHover: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
  },
  {
    light:
      "bg-blue-50 border-blue-200 text-blue-600 group-hover:border-blue-400 group-hover:shadow-[0_4px_10px_rgba(59,130,246,0.15)]",
    dark: "dark:from-[#172554] dark:to-[#0C1633] dark:border-[#1E40AF] dark:text-[#93C5FD]",
    darkHover:
      "dark:group-hover:from-[#1E40AF] dark:group-hover:border-[#3B82F6] dark:group-hover:text-[#DBEAFE] dark:group-hover:shadow-[0_4px_12px_rgba(59,130,246,0.25)]",
    textHover: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
  },
  {
    light:
      "bg-purple-50 border-purple-200 text-purple-600 group-hover:border-purple-400 group-hover:shadow-[0_4px_10px_rgba(168,85,247,0.15)]",
    dark: "dark:from-[#3B0764] dark:to-[#22043A] dark:border-[#6B21A8] dark:text-[#D8B4FE]",
    darkHover:
      "dark:group-hover:from-[#6B21A8] dark:group-hover:border-[#A855F7] dark:group-hover:text-[#F3E8FF] dark:group-hover:shadow-[0_4px_12px_rgba(168,85,247,0.25)]",
    textHover: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
  },
  {
    light:
      "bg-orange-50 border-orange-200 text-orange-600 group-hover:border-orange-400 group-hover:shadow-[0_4px_10px_rgba(249,115,22,0.15)]",
    dark: "dark:from-[#431407] dark:to-[#260B03] dark:border-[#9A3412] dark:text-[#FDBA74]",
    darkHover:
      "dark:group-hover:from-[#9A3412] dark:group-hover:border-[#F97316] dark:group-hover:text-[#FFEDD5] dark:group-hover:shadow-[0_4px_12px_rgba(249,115,22,0.25)]",
    textHover: "group-hover:text-orange-600 dark:group-hover:text-orange-400",
  },
  {
    light:
      "bg-teal-50 border-teal-200 text-teal-600 group-hover:border-teal-400 group-hover:shadow-[0_4px_10px_rgba(20,184,166,0.15)]",
    dark: "dark:from-[#042F2E] dark:to-[#021D1C] dark:border-[#115E59] dark:text-[#5EEAD4]",
    darkHover:
      "dark:group-hover:from-[#115E59] dark:group-hover:border-[#14B8A6] dark:group-hover:text-[#CCFBF1] dark:group-hover:shadow-[0_4px_12px_rgba(20,184,166,0.25)]",
    textHover: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    light:
      "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-600 group-hover:border-fuchsia-400 group-hover:shadow-[0_4px_10px_rgba(217,70,239,0.15)]",
    dark: "dark:from-[#4A044E] dark:to-[#2A0230] dark:border-[#86198F] dark:text-[#F0ABFC]",
    darkHover:
      "dark:group-hover:from-[#86198F] dark:group-hover:border-[#D946EF] dark:group-hover:text-[#FAE8FF] dark:group-hover:shadow-[0_4px_12px_rgba(217,70,239,0.25)]",
    textHover: "group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400",
  },
  {
    light:
      "bg-cyan-50 border-cyan-200 text-cyan-600 group-hover:border-cyan-400 group-hover:shadow-[0_4px_10px_rgba(6,182,212,0.15)]",
    dark: "dark:from-[#083344] dark:to-[#04212B] dark:border-[#155E75] dark:text-[#67E8F9]",
    darkHover:
      "dark:group-hover:from-[#155E75] dark:group-hover:border-[#06B6D4] dark:group-hover:text-[#CFFAFE] dark:group-hover:shadow-[0_4px_12px_rgba(6,182,212,0.25)]",
    textHover: "group-hover:text-cyan-600 dark:group-hover:text-cyan-400",
  },
];

export function QuickLinks() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryLinks = quickLinksData
    .filter(
      (link) =>
        !link.title.includes("مشاهده همه") &&
        !link.href.includes("all-categories")
    )
    .slice(0, 9);

  return (
    <>
      <section
        className="mb-8 mt-6 w-full sm:mb-12 sm:mt-8"
        aria-label="دسته‌بندی‌های سریع"
        dir="rtl"
      >
        <nav className="flex w-full items-start justify-start gap-10 overflow-x-auto px-6 pb-3 pt-2 scrollbar-hide sm:gap-12 sm:px-8 lg:justify-between lg:gap-4 xl:gap-2">
          {categoryLinks.map((link, index) => {
            const theme =
              ITEM_COLORS[index % ITEM_COLORS.length] ?? DEFAULT_THEME;

            return (
              <Link
                key={link.href}
                href={link.href}
                className="group flex min-w-[72px] shrink-0 cursor-pointer flex-col items-center gap-2 text-center"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full border bg-gradient-to-br transition-all duration-300 group-hover:-translate-y-1 sm:h-16 sm:w-16 ${theme.light} ${theme.dark} ${theme.darkHover}`}
                >
                  <link.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                <span
                  className={`whitespace-nowrap text-xs font-medium text-[#5C4033] transition-colors duration-300 dark:text-[#EAE0D5] sm:text-sm ${theme.textHover}`}
                >
                  {link.title}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group flex min-w-[72px] shrink-0 cursor-pointer flex-col items-center gap-2 text-center"
            aria-label="مشاهده همه دسته‌بندی‌ها"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full border bg-gradient-to-br transition-all duration-300 group-hover:-translate-y-1 sm:h-16 sm:w-16 ${DEFAULT_THEME.light} ${DEFAULT_THEME.dark} ${DEFAULT_THEME.darkHover}`}
            >
              <LayoutGrid className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>

            <span
              className={`whitespace-nowrap text-xs font-medium text-[#5C4033] transition-colors duration-300 dark:text-[#EAE0D5] sm:text-sm ${DEFAULT_THEME.textHover}`}
            >
              مشاهده همه
            </span>
          </button>
        </nav>
      </section>

      <AllCategoriesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mainCategories={categoryLinks}
      />
    </>
  );
}
