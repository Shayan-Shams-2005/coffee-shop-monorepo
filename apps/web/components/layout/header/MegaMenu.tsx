
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  LayoutGrid,
} from "lucide-react";

import { megaMenuCategories } from "../../../config/menu";

export function MegaMenu() {
  const [activeTab, setActiveTab] = useState<string>(
    megaMenuCategories[0]?.id || ""
  );

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    megaMenuCategories[0]?.id || null
  );

  return (
    <>
      {/* ================================================== */}
      {/* DESKTOP MEGA MENU */}
      {/* ================================================== */}

      <div className="hidden lg:flex group h-full items-center relative">
        <button
          type="button"
          className="
            flex items-center gap-3 pl-4 pr-1 py-1 rounded-full
            transition-all
            bg-white border border-[#D4A373]
            text-[#2C1E16]
            hover:shadow-[0_4px_15px_rgba(212,163,115,0.15)]
            dark:bg-[#231511]
            dark:border-[#3c2317]
            dark:text-[#E3C3A4]
            dark:hover:border-[#C68E58]
            dark:hover:shadow-[0_4px_15px_rgba(198,142,88,0.15)]
            font-bold
          "
          aria-label="دسته‌بندی کالاها"
        >
          <div
            className="
              w-9 h-9 rounded-full
              flex items-center justify-center
              shadow-sm text-white
              transition-colors
              bg-[#D4A373]
              group-hover:bg-[#C29262]
              dark:bg-[#754e35]
              dark:group-hover:bg-[#C68E58]
            "
          >
            <LayoutGrid className="w-4 h-4" />
          </div>

          <span className="text-sm pt-0.5">
            دسته‌بندی کالاها
          </span>

          <ChevronDown
            className="
              w-4 h-4
              transition-transform duration-300
              group-hover:rotate-180
              text-[#D4A373]
              dark:text-[#C68E58]
            "
          />
        </button>

        {/* Desktop Dropdown */}
        <div
          dir="rtl"
          className="
            absolute top-[60px] right-0
            w-[min(1100px,95vw)]
            max-h-[80vh]
            shadow-[0_20px_60px_rgba(0,0,0,0.08)]
            rounded-bl-[32px] rounded-br-[32px]
            opacity-0 invisible
            group-hover:opacity-100
            group-hover:visible
            transition-all duration-300
            z-50
            flex overflow-hidden
            transform origin-top
            group-hover:scale-y-100 scale-y-95
            bg-white border border-[#F0EBE1]
            dark:bg-[#231511]
            dark:border-[#3c2317]
            dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)]
          "
        >
          {/* Right Column: Categories */}
          <div
            className="
              w-[230px] shrink-0 py-4 flex flex-col
              bg-[#FDFCFB]
              border-l border-[#F0EBE1]
              dark:bg-[#1A1412]
              dark:border-l-[#3c2317]
              overflow-y-auto
            "
          >
            {megaMenuCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={() => setActiveTab(cat.id)}
                onClick={() => setActiveTab(cat.id)}
                className={`
                  flex items-center justify-between
                  px-5 py-3
                  text-right
                  cursor-pointer
                  transition-all
                  font-bold
                  border-r-[3px]
                  ${
                    activeTab === cat.id
                      ? "bg-white border-[#D4A373] text-[#2C1E16] shadow-[0_2px_10px_rgba(0,0,0,0.02)] z-10 dark:bg-[#231511] dark:border-[#C68E58] dark:text-white"
                      : "text-[#5A4A42] hover:bg-[#F9F8F6] hover:text-[#4A3022] border-transparent dark:text-[#ba8d71] dark:hover:bg-[#3c2317] dark:hover:text-[#E3C3A4]"
                  }
                `}
              >
                <span className="text-[13px]">
                  {cat.title}
                </span>

                <ChevronLeft
                  className={`
                    w-3.5 h-3.5 transition-colors
                    ${
                      activeTab === cat.id
                        ? "text-[#D4A373] dark:text-[#C68E58]"
                        : "text-[#D4A373]/30 dark:text-[#C68E58]/30"
                    }
                  `}
                />
              </button>
            ))}

            <div className="
              mt-auto pt-2
              border-t border-[#F0EBE1]
              dark:border-[#3c2317]
            ">
              <Link
                href="/wholesale"
                className="
                  flex items-center gap-2
                  px-5 py-3
                  text-[13px] font-bold
                  transition-colors
                  text-[#2C1E16]
                  hover:text-[#D4A373]
                  hover:bg-[#F9F8F6]
                  dark:text-[#E3C3A4]
                  dark:hover:text-[#C68E58]
                  dark:hover:bg-[#3c2317]
                "
              >
                🏢 خرید عمده و سازمانی
              </Link>
            </div>
          </div>

          {/* Left Column: Category Content */}
          <div className="
            flex-1 min-h-[550px]
            relative
            bg-white dark:bg-[#231511]
            overflow-y-auto
          ">
            {megaMenuCategories.map((cat) => (
              <div
                key={`content-${cat.id}`}
                className={`
                  p-10 w-full
                  transition-opacity duration-300
                  ${
                    activeTab === cat.id
                      ? "block opacity-100 z-10"
                      : "hidden opacity-0 z-0 pointer-events-none"
                  }
                `}
              >
                <div className="
                  flex items-center gap-3
                  mb-8 pb-4
                  border-b border-[#F0EBE1]
                  dark:border-[#3c2317]
                ">
                  <div className="
                    w-1.5 h-6
                    bg-[#D4A373]
                    dark:bg-[#C68E58]
                    rounded-full
                  " />

                  <h2 className="
                    text-xl font-black
                    text-[#2C1E16]
                    dark:text-white
                  ">
                    {cat.title}
                  </h2>
                </div>

                <div className="flex gap-8 w-full">
                  {[0, 1, 2].map((colIndex) => {
                    const colSections = cat.sections?.filter(
                      (_, idx) => idx % 3 === colIndex
                    );

                    return (
                      <div
                        key={colIndex}
                        className="flex-1 flex flex-col gap-10"
                      >
                        {colSections?.map((section, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-4"
                          >
                            <h3 className="
                              font-black text-[15px]
                              flex items-center gap-2
                              text-[#4A3022]
                              dark:text-[#E3C3A4]
                            ">
                              <div className="
                                w-1.5 h-1.5 rounded-full
                                bg-[#D4A373]/50
                                dark:bg-[#C68E58]/50
                              " />

                              {section.title}
                            </h3>

                            <ul className="flex flex-col gap-3">
                              {section.items?.map((item, itemIdx) => (
                                <li key={itemIdx}>
                                  <Link
                                    href="/shop"
                                    className="
                                      text-[13px] font-medium
                                      transition-colors
                                      flex items-center gap-2
                                      group/link
                                      text-[#8C7A6B]
                                      hover:text-[#D4A373]
                                      dark:text-[#ba8d71]
                                      dark:hover:text-[#C68E58]
                                    "
                                  >
                                    <span className="
                                      w-1 h-1 rounded-full
                                      transition-colors
                                      bg-gray-200
                                      group-hover/link:bg-[#D4A373]
                                      dark:bg-[#3c2317]
                                      dark:group-hover/link:bg-[#C68E58]
                                    " />

                                    {item}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* MOBILE MEGA MENU */}
      {/* ================================================== */}

      <div className="lg:hidden w-full" dir="rtl">
        {/* Mobile Trigger */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-expanded={isMobileOpen}
          className="
            w-full
            flex items-center justify-between
            gap-3
            px-4 py-3
            rounded-xl
            bg-white
            border border-[#E3C3A4]/60
            text-[#3D2616]
            dark:bg-[#231511]
            dark:border-[#3c2317]
            dark:text-[#E3C3A4]
            font-bold
            shadow-sm
            active:scale-[0.99]
            transition-all
          "
        >
          <span className="flex items-center gap-3">
            <span className="
              w-9 h-9 rounded-full
              flex items-center justify-center
              bg-[#D4A373]
              text-white
              dark:bg-[#754e35]
            ">
              <LayoutGrid className="w-4 h-4" />
            </span>

            <span className="text-sm">
              دسته‌بندی کالاها
            </span>
          </span>

          <ChevronDown
            className={`
              w-5 h-5
              text-[#C68E58]
              transition-transform duration-300
              ${isMobileOpen ? "rotate-180" : ""}
            `}
          />
        </button>

        {/* Mobile Categories */}
        {isMobileOpen && (
          <div className="
            mt-3
            rounded-xl
            overflow-hidden
            border border-[#E3C3A4]/40
            bg-white
            dark:bg-[#231511]
            dark:border-[#3c2317]
            shadow-sm
          ">
            {megaMenuCategories.map((cat) => {
              const isExpanded = expandedCategory === cat.id;

              return (
                <div
                  key={cat.id}
                  className="
                    border-b border-[#F0EBE1]
                    dark:border-[#3c2317]
                    last:border-b-0
                  "
                >
                  {/* Category Heading */}
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCategory(
                        isExpanded ? null : cat.id
                      )
                    }
                    aria-expanded={isExpanded}
                    className={`
                      w-full
                      flex items-center justify-between
                      gap-3
                      px-4 py-4
                      text-right
                      transition-colors
                      ${
                        isExpanded
                          ? "bg-[#FCF9F5] text-[#C68E58] dark:bg-[#1A1412] dark:text-[#E3C3A4]"
                          : "text-[#5C4033] dark:text-[#EAE0D5] hover:bg-[#FCF9F5] dark:hover:bg-[#1A1412]"
                      }
                    `}
                  >
                    <span className="text-sm font-bold">
                      {cat.title}
                    </span>

                    <ChevronDown
                      className={`
                        w-4 h-4 shrink-0
                        transition-transform duration-300
                        ${
                          isExpanded ? "rotate-180" : ""
                        }
                      `}
                    />
                  </button>

                  {/* Category Sections */}
                  {isExpanded && (
                    <div className="
                      px-4 pt-2 pb-5
                      bg-[#FCF9F5]
                      dark:bg-[#1A1412]
                    ">
                      {cat.sections?.map((section, sectionIdx) => (
                        <div
                          key={sectionIdx}
                          className="mb-5 last:mb-0"
                        >
                          <h3 className="
                            text-xs font-black
                            mb-3
                            flex items-center gap-2
                            text-[#C68E58]
                            dark:text-[#D4A373]
                          ">
                            <span className="
                              w-1.5 h-1.5 rounded-full
                              bg-[#D4A373]
                            " />

                            {section.title}
                          </h3>

                          <div className="flex flex-col gap-1">
                            {section.items?.map((item, itemIdx) => (
                              <Link
                                key={itemIdx}
                                href="/shop"
                                onClick={() => setIsMobileOpen(false)}
                                className="
                                  flex items-center gap-2
                                  py-2 px-2
                                  rounded-lg
                                  text-[13px]
                                  font-medium
                                  text-[#8C7A6B]
                                  hover:text-[#C68E58]
                                  hover:bg-[#E3C3A4]/15
                                  dark:text-[#ba8d71]
                                  dark:hover:text-[#E3C3A4]
                                  dark:hover:bg-white/5
                                  transition-colors
                                "
                              >
                                <ChevronLeft className="
                                  w-3.5 h-3.5 shrink-0
                                  text-[#D4A373]/60
                                " />

                                {item}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Wholesale Link */}
            <Link
              href="/wholesale"
              onClick={() => setIsMobileOpen(false)}
              className="
                flex items-center gap-2
                px-4 py-4
                text-sm font-bold
                text-[#5C4033]
                bg-[#FDFCFB]
                hover:bg-[#F9F8F6]
                dark:bg-[#1A1412]
                dark:text-[#E3C3A4]
                dark:hover:bg-[#3c2317]
                transition-colors
              "
            >
              🏢 خرید عمده و سازمانی
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
