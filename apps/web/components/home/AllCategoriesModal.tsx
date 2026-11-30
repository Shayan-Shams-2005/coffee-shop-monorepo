
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  ChevronDown,
  ChevronLeft,
  Coffee,
  Globe,
  Zap,
  CupSoda,
  CookingPot,
  Wrench,
  Utensils,
  Tags,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { allCategories } from "../../config/all-categories";

interface MainCategory {
  title: string;
  href: string;
  icon: LucideIcon;
}

interface AllCategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  mainCategories: MainCategory[];
}

interface CategoryColor {
  light: string;
  dark: string;
  hover: string;
  darkHover: string;
  textHover: string;
}

const DEFAULT_MAIN_CATEGORY_COLOR: CategoryColor = {
  light: "bg-amber-50 border-amber-200 text-amber-600",
  dark: "dark:bg-[#451A03] dark:border-[#78350F] dark:text-[#FDE68A]",
  hover:
    "group-hover:border-amber-400 group-hover:bg-amber-100 group-hover:shadow-[0_4px_10px_rgba(217,119,6,0.15)]",
  darkHover:
    "dark:group-hover:bg-[#78350F] dark:group-hover:border-[#F59E0B] dark:group-hover:text-[#FEF3C7] dark:group-hover:shadow-[0_4px_12px_rgba(245,158,11,0.25)]",
  textHover:
    "group-hover:text-amber-600 dark:group-hover:text-amber-400",
};

const MAIN_CATEGORY_COLORS: CategoryColor[] = [
  DEFAULT_MAIN_CATEGORY_COLOR,
  {
    light: "bg-emerald-50 border-emerald-200 text-emerald-600",
    dark: "dark:bg-[#022C22] dark:border-[#065F46] dark:text-[#6EE7B7]",
    hover:
      "group-hover:border-emerald-400 group-hover:bg-emerald-100 group-hover:shadow-[0_4px_10px_rgba(16,185,129,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#064E3B] dark:group-hover:border-[#10B981] dark:group-hover:text-[#A7F3D0] dark:group-hover:shadow-[0_4px_12px_rgba(16,185,129,0.25)]",
    textHover:
      "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    light: "bg-rose-50 border-rose-200 text-rose-600",
    dark: "dark:bg-[#4C0519] dark:border-[#881337] dark:text-[#FDA4AF]",
    hover:
      "group-hover:border-rose-400 group-hover:bg-rose-100 group-hover:shadow-[0_4px_10px_rgba(244,63,94,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#881337] dark:group-hover:border-[#F43F5E] dark:group-hover:text-[#FFE4E6] dark:group-hover:shadow-[0_4px_12px_rgba(244,63,94,0.25)]",
    textHover:
      "group-hover:text-rose-600 dark:group-hover:text-rose-400",
  },
  {
    light: "bg-blue-50 border-blue-200 text-blue-600",
    dark: "dark:bg-[#172554] dark:border-[#1E40AF] dark:text-[#93C5FD]",
    hover:
      "group-hover:border-blue-400 group-hover:bg-blue-100 group-hover:shadow-[0_4px_10px_rgba(59,130,246,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#1E40AF] dark:group-hover:border-[#3B82F6] dark:group-hover:text-[#DBEAFE] dark:group-hover:shadow-[0_4px_12px_rgba(59,130,246,0.25)]",
    textHover:
      "group-hover:text-blue-600 dark:group-hover:text-blue-400",
  },
  {
    light: "bg-purple-50 border-purple-200 text-purple-600",
    dark: "dark:bg-[#3B0764] dark:border-[#6B21A8] dark:text-[#D8B4FE]",
    hover:
      "group-hover:border-purple-400 group-hover:bg-purple-100 group-hover:shadow-[0_4px_10px_rgba(168,85,247,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#6B21A8] dark:group-hover:border-[#A855F7] dark:group-hover:text-[#F3E8FF] dark:group-hover:shadow-[0_4px_12px_rgba(168,85,247,0.25)]",
    textHover:
      "group-hover:text-purple-600 dark:group-hover:text-purple-400",
  },
  {
    light: "bg-orange-50 border-orange-200 text-orange-600",
    dark: "dark:bg-[#431407] dark:border-[#9A3412] dark:text-[#FDBA74]",
    hover:
      "group-hover:border-orange-400 group-hover:bg-orange-100 group-hover:shadow-[0_4px_10px_rgba(249,115,22,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#9A3412] dark:group-hover:border-[#F97316] dark:group-hover:text-[#FFEDD5] dark:group-hover:shadow-[0_4px_12px_rgba(249,115,22,0.25)]",
    textHover:
      "group-hover:text-orange-600 dark:group-hover:text-orange-400",
  },
  {
    light: "bg-teal-50 border-teal-200 text-teal-600",
    dark: "dark:bg-[#042F2E] dark:border-[#115E59] dark:text-[#5EEAD4]",
    hover:
      "group-hover:border-teal-400 group-hover:bg-teal-100 group-hover:shadow-[0_4px_10px_rgba(20,184,166,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#115E59] dark:group-hover:border-[#14B8A6] dark:group-hover:text-[#CCFBF1] dark:group-hover:shadow-[0_4px_12px_rgba(20,184,166,0.25)]",
    textHover:
      "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    light: "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-600",
    dark: "dark:bg-[#4A044E] dark:border-[#86198F] dark:text-[#F0ABFC]",
    hover:
      "group-hover:border-fuchsia-400 group-hover:bg-fuchsia-100 group-hover:shadow-[0_4px_10px_rgba(217,70,239,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#86198F] dark:group-hover:border-[#D946EF] dark:group-hover:text-[#FAE8FF] dark:group-hover:shadow-[0_4px_12px_rgba(217,70,239,0.25)]",
    textHover:
      "group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400",
  },
  {
    light: "bg-cyan-50 border-cyan-200 text-cyan-600",
    dark: "dark:bg-[#083344] dark:border-[#155E75] dark:text-[#67E8F9]",
    hover:
      "group-hover:border-cyan-400 group-hover:bg-cyan-100 group-hover:shadow-[0_4px_10px_rgba(6,182,212,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#155E75] dark:group-hover:border-[#06B6D4] dark:group-hover:text-[#CFFAFE] dark:group-hover:shadow-[0_4px_12px_rgba(6,182,212,0.25)]",
    textHover:
      "group-hover:text-cyan-600 dark:group-hover:text-cyan-400",
  },
];

interface AccordionVisual extends CategoryColor {
  icon: LucideIcon;
  headerHover: string;
  headerDarkHover: string;
}

const CATEGORY_VISUALS: Record<string, AccordionVisual> = {
  "coffee-types": {
    icon: Coffee,
    light: "bg-amber-50 text-amber-700 border-amber-200",
    dark: "dark:bg-[#451A03] dark:text-[#FCD34D] dark:border-[#78350F]",
    hover:
      "group-hover:bg-amber-100 group-hover:border-amber-400 group-hover:shadow-[0_4px_10px_rgba(217,119,6,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#78350F] dark:group-hover:border-[#F59E0B] dark:group-hover:text-[#FEF3C7] dark:group-hover:shadow-[0_4px_12px_rgba(245,158,11,0.25)]",
    textHover:
      "group-hover:text-amber-600 dark:group-hover:text-amber-400",
    headerHover: "group-hover:bg-amber-50/60",
    headerDarkHover: "dark:group-hover:bg-amber-950/30",
  },
  "single-origin": {
    icon: Globe,
    light: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dark: "dark:bg-[#022C22] dark:text-[#6EE7B7] dark:border-[#065F46]",
    hover:
      "group-hover:bg-emerald-100 group-hover:border-emerald-400 group-hover:shadow-[0_4px_10px_rgba(16,185,129,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#064E3B] dark:group-hover:border-[#10B981] dark:group-hover:text-[#A7F3D0] dark:group-hover:shadow-[0_4px_12px_rgba(16,185,129,0.25)]",
    textHover:
      "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
    headerHover: "group-hover:bg-emerald-50/60",
    headerDarkHover: "dark:group-hover:bg-emerald-950/30",
  },
  "instant-capsule": {
    icon: Zap,
    light: "bg-violet-50 text-violet-700 border-violet-200",
    dark: "dark:bg-[#2E1065] dark:text-[#C4B5FD] dark:border-[#5B21B6]",
    hover:
      "group-hover:bg-violet-100 group-hover:border-violet-400 group-hover:shadow-[0_4px_10px_rgba(139,92,246,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#4C1D95] dark:group-hover:border-[#8B5CF6] dark:group-hover:text-[#EDE9FE] dark:group-hover:shadow-[0_4px_12px_rgba(139,92,246,0.25)]",
    textHover:
      "group-hover:text-violet-600 dark:group-hover:text-violet-400",
    headerHover: "group-hover:bg-violet-50/60",
    headerDarkHover: "dark:group-hover:bg-violet-950/30",
  },
  "tea-powders": {
    icon: CupSoda,
    light: "bg-rose-50 text-rose-700 border-rose-200",
    dark: "dark:bg-[#4C0519] dark:text-[#FDA4AF] dark:border-[#881337]",
    hover:
      "group-hover:bg-rose-100 group-hover:border-rose-400 group-hover:shadow-[0_4px_10px_rgba(244,63,94,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#881337] dark:group-hover:border-[#F43F5E] dark:group-hover:text-[#FFE4E6] dark:group-hover:shadow-[0_4px_12px_rgba(244,63,94,0.25)]",
    textHover:
      "group-hover:text-rose-600 dark:group-hover:text-rose-400",
    headerHover: "group-hover:bg-rose-50/60",
    headerDarkHover: "dark:group-hover:bg-rose-950/30",
  },
  "coffee-makers": {
    icon: CookingPot,
    light: "bg-blue-50 text-blue-700 border-blue-200",
    dark: "dark:bg-[#172554] dark:text-[#93C5FD] dark:border-[#1E40AF]",
    hover:
      "group-hover:bg-blue-100 group-hover:border-blue-400 group-hover:shadow-[0_4px_10px_rgba(59,130,246,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#1E40AF] dark:group-hover:border-[#3B82F6] dark:group-hover:text-[#DBEAFE] dark:group-hover:shadow-[0_4px_12px_rgba(59,130,246,0.25)]",
    textHover:
      "group-hover:text-blue-600 dark:group-hover:text-blue-400",
    headerHover: "group-hover:bg-blue-50/60",
    headerDarkHover: "dark:group-hover:bg-blue-950/30",
  },
  accessories: {
    icon: Wrench,
    light: "bg-orange-50 text-orange-700 border-orange-200",
    dark: "dark:bg-[#431407] dark:text-[#FDBA74] dark:border-[#9A3412]",
    hover:
      "group-hover:bg-orange-100 group-hover:border-orange-400 group-hover:shadow-[0_4px_10px_rgba(249,115,22,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#9A3412] dark:group-hover:border-[#F97316] dark:group-hover:text-[#FFEDD5] dark:group-hover:shadow-[0_4px_12px_rgba(249,115,22,0.25)]",
    textHover:
      "group-hover:text-orange-600 dark:group-hover:text-orange-400",
    headerHover: "group-hover:bg-orange-50/60",
    headerDarkHover: "dark:group-hover:bg-orange-950/30",
  },
  "serve-ware": {
    icon: Utensils,
    light: "bg-teal-50 text-teal-700 border-teal-200",
    dark: "dark:bg-[#042F2E] dark:text-[#5EEAD4] dark:border-[#115E59]",
    hover:
      "group-hover:bg-teal-100 group-hover:border-teal-400 group-hover:shadow-[0_4px_10px_rgba(20,184,166,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#115E59] dark:group-hover:border-[#14B8A6] dark:group-hover:text-[#CCFBF1] dark:group-hover:shadow-[0_4px_12px_rgba(20,184,166,0.25)]",
    textHover:
      "group-hover:text-teal-600 dark:group-hover:text-teal-400",
    headerHover: "group-hover:bg-teal-50/60",
    headerDarkHover: "dark:group-hover:bg-teal-950/30",
  },
  brands: {
    icon: Tags,
    light: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
    dark: "dark:bg-[#4A044E] dark:text-[#F0ABFC] dark:border-[#86198F]",
    hover:
      "group-hover:bg-fuchsia-100 group-hover:border-fuchsia-400 group-hover:shadow-[0_4px_10px_rgba(217,70,239,0.15)]",
    darkHover:
      "dark:group-hover:bg-[#86198F] dark:group-hover:border-[#D946EF] dark:group-hover:text-[#FAE8FF] dark:group-hover:shadow-[0_4px_12px_rgba(217,70,239,0.25)]",
    textHover:
      "group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400",
    headerHover: "group-hover:bg-fuchsia-50/60",
    headerDarkHover: "dark:group-hover:bg-fuchsia-950/30",
  },
};

const DEFAULT_CATEGORY_VISUAL: AccordionVisual = {
  icon: Coffee,
  light: "bg-amber-50 text-amber-700 border-amber-200",
  dark: "dark:bg-[#451A03] dark:text-[#FCD34D] dark:border-[#78350F]",
  hover:
    "group-hover:bg-amber-100 group-hover:border-amber-400 group-hover:shadow-[0_4px_10px_rgba(217,119,6,0.15)]",
  darkHover:
    "dark:group-hover:bg-[#78350F] dark:group-hover:border-[#F59E0B] dark:group-hover:text-[#FEF3C7] dark:group-hover:shadow-[0_4px_12px_rgba(245,158,11,0.25)]",
  textHover:
    "group-hover:text-amber-600 dark:group-hover:text-amber-400",
  headerHover: "group-hover:bg-amber-50/60",
  headerDarkHover: "dark:group-hover:bg-amber-950/30",
};

export function AllCategoriesModal({
  isOpen,
  onClose,
  mainCategories,
}: AllCategoriesModalProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setExpandedCategory(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const getShopHref = (categoryName: string) =>
    `/shop?category=${encodeURIComponent(categoryName)}`;

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory((current) =>
      current === categoryId ? null : categoryId
    );
  };

  // Keep the original order while assigning alternating categories
  // to the right and left columns on desktop.
  const rightColumnCategories = allCategories.filter(
    (_, index) => index % 2 === 0
  );

  const leftColumnCategories = allCategories.filter(
    (_, index) => index % 2 !== 0
  );

  const renderAccordion = (category: (typeof allCategories)[number]) => {
    const isExpanded = expandedCategory === category.id;

    const visual =
      CATEGORY_VISUALS[category.id] ?? DEFAULT_CATEGORY_VISUAL;

    const CategoryIcon = visual.icon;

    return (
      <div
        key={category.id}
        className={`
          mb-3 overflow-hidden rounded-2xl border
          border-[#E7DED5] bg-white
          transition-all duration-300
          dark:border-[#3C2A20] dark:bg-[#211610]
          ${
            isExpanded
              ? "border-[#C68E58]/60 shadow-md dark:border-[#9B7048]"
              : "hover:border-[#C68E58]/50 hover:shadow-sm"
          }
        `}
      >
        {/* Accordion Header */}
        <button
          type="button"
          onClick={() => toggleCategory(category.id)}
          aria-expanded={isExpanded}
          aria-controls={`category-content-${category.id}`}
          className={`
            group flex min-h-[76px] w-full cursor-pointer items-center
            justify-between gap-3 px-4 py-4
            text-right transition-colors duration-300
            ${visual.headerHover}
            ${visual.headerDarkHover}
            sm:px-5
          `}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`
                flex h-12 w-12 shrink-0 items-center
                justify-center rounded-xl border
                transition-all duration-300
                ${visual.light}
                ${visual.dark}
                ${visual.hover}
                ${visual.darkHover}
              `}
            >
              <CategoryIcon className="h-6 w-6" />
            </div>

            <div className="flex min-w-0 flex-col gap-1">
              <span
                className={`
                  text-sm font-black
                  text-[#5C4033]
                  transition-colors duration-300
                  dark:text-[#EAE0D5]
                  sm:text-[15px]
                  ${visual.textHover}
                `}
              >
                {category.title}
              </span>

              <span className="text-[11px] text-[#9A8B7D] dark:text-[#A89F91]">
                {category.sections.length} گروه دسته‌بندی
              </span>
            </div>
          </div>

          <div
            className={`
              flex h-9 w-9 shrink-0 items-center
              justify-center rounded-full
              bg-[#F8EFE5] text-[#A87950]
              transition-all duration-300
              dark:bg-[#3B281D] dark:text-[#D4A373]
              ${isExpanded ? "rotate-180" : ""}
            `}
          >
            <ChevronDown className="h-5 w-5" />
          </div>
        </button>

        {/* Accordion Content */}
        <div
          id={`category-content-${category.id}`}
          className={`
            grid transition-[grid-template-rows,opacity]
            duration-300 ease-in-out
            ${
              isExpanded
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }
          `}
        >
          <div className="overflow-hidden">
            <div
              className="
                border-t border-[#EDE4DB]
                px-4 pb-5 pt-4
                dark:border-[#3C2A20]
                sm:px-5
              "
            >
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                {category.sections.map((section, sectionIndex) => (
                  <div
                    key={`${category.id}-${sectionIndex}`}
                    className="flex min-w-0 flex-col gap-2"
                  >
                    <h5
                      className="
                        flex items-center gap-2
                        text-xs font-black
                        text-[#C68E58]
                        dark:text-[#D4A373]
                      "
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C68E58]" />
                      {section.title}
                    </h5>

                    <div className="flex flex-col gap-1">
                      {section.items.map((item, itemIndex) => (
                        <Link
                          key={`${category.id}-${sectionIndex}-${itemIndex}`}
                          href={getShopHref(item)}
                          onClick={onClose}
                          className="
                            flex min-h-9 cursor-pointer items-center gap-2
                            rounded-lg px-2 py-2
                            text-xs font-medium
                            text-[#817365]
                            transition-colors duration-300
                            hover:bg-amber-50
                            hover:text-[#C68E58]
                            dark:text-[#B7A99A]
                            dark:hover:bg-white/5
                            dark:hover:text-[#D4A373]
                          "
                        >
                          <ChevronLeft
                            className="
                              h-4 w-4 shrink-0
                              text-[#C68E58]
                            "
                          />

                          <span>{item}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="
        fixed inset-0 z-[130]
        flex items-center justify-center
        bg-black/65 backdrop-blur-sm
        sm:p-4
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="all-categories-modal-title"
        dir="rtl"
        className="
          flex h-[100dvh] max-h-[100dvh] w-full
          flex-col overflow-hidden
          rounded-none bg-[#FCF9F5] shadow-2xl
          dark:bg-[#1A110F]
          sm:h-[90vh] sm:max-h-[900px] sm:max-w-6xl
          sm:rounded-[24px]
        "
      >
        {/* Header */}
        <div
          className="
            flex shrink-0 items-center justify-between
            gap-3 border-b border-[#E3C3A4]/40
            px-4 py-4
            dark:border-[#3c2317]
            sm:px-6 sm:py-5
          "
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="h-7 w-1.5 shrink-0 rounded-full bg-[#C68E58] sm:h-8 sm:w-2" />

            <h3
              id="all-categories-modal-title"
              className="
                text-sm font-black text-[#3D2616]
                dark:text-white
                sm:text-lg md:text-xl
              "
            >
              تمام دسته‌بندی‌های نئو کافه
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center
              rounded-full text-[#5C4033]
              transition-colors
              hover:bg-black/5 active:bg-black/10
              dark:text-[#EAE0D5] dark:hover:bg-white/10
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-amber-500
            "
            aria-label="بستن پنجره"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          className="
            min-h-0 flex-1 overflow-y-auto
            overscroll-contain px-4 py-5
            [-webkit-overflow-scrolling:touch]
            sm:px-6 sm:py-6 md:px-8
          "
        >
          {/* Main Categories */}
          <section className="mb-9">
            <div className="mb-5 flex items-center gap-2">
              <h4 className="text-sm font-black text-[#3D2616] dark:text-[#EAE0D5] sm:text-base">
                دسته‌بندی‌های اصلی
              </h4>

              <span className="h-px flex-1 bg-[#E3C3A4]/50 dark:bg-[#3c2317]" />
            </div>

            <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-5 sm:gap-x-5 lg:grid-cols-9 lg:gap-x-3">
              {mainCategories.map((category, index) => {
                const Icon = category.icon;

                const color =
                  MAIN_CATEGORY_COLORS[
                    index % MAIN_CATEGORY_COLORS.length
                  ] ?? DEFAULT_MAIN_CATEGORY_COLOR;

                return (
                  <Link
                    key={category.href}
                    href={category.href}
                    onClick={onClose}
                    className="
                      group flex min-w-0 cursor-pointer flex-col items-center
                      gap-2 text-center
                    "
                  >
                    <div
                      className={`
                        flex h-14 w-14 items-center justify-center
                        rounded-full border
                        transition-all duration-300
                        group-hover:-translate-y-1
                        sm:h-[62px] sm:w-[62px]
                        ${color.light}
                        ${color.dark}
                        ${color.hover}
                        ${color.darkHover}
                      `}
                    >
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </div>

                    <span
                      className={`
                        max-w-full text-xs font-medium
                        text-[#5C4033]
                        transition-colors duration-300
                        dark:text-[#EAE0D5]
                        sm:text-sm
                        ${color.textHover}
                      `}
                    >
                      {category.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Other Categories */}
          <section>
            <div className="mb-5 flex items-center gap-2">
              <h4 className="text-sm font-black text-[#3D2616] dark:text-[#EAE0D5] sm:text-base">
                سایر دسته‌بندی‌ها
              </h4>

              <span className="h-px flex-1 bg-[#E3C3A4]/50 dark:bg-[#3c2317]" />
            </div>

            {/* Mobile: One column, original order */}
            <div className="flex flex-col gap-3 lg:hidden">
              {allCategories.map((category) => renderAccordion(category))}
            </div>

            {/* Desktop: Two completely independent columns */}
            <div className="hidden items-start gap-4 lg:grid lg:grid-cols-2">
              {/* Right column */}
              <div className="flex min-w-0 flex-col gap-3">
                {rightColumnCategories.map((category) =>
                  renderAccordion(category)
                )}
              </div>

              {/* Left column */}
              <div className="flex min-w-0 flex-col gap-3">
                {leftColumnCategories.map((category) =>
                  renderAccordion(category)
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
