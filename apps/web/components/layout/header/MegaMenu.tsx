
"use client";

import { useState, useRef, useEffect, type RefObject } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ChevronDown,
  ChevronLeft,
  LayoutGrid,
} from "lucide-react";

import { megaMenuCategories } from "../../../config/menu";

interface MegaMenuProps {
  headerRef?: RefObject<HTMLElement | null>;
}

interface DropdownPosition {
  top: number;
  right: number;
  width: number;
}

export function MegaMenu({ headerRef }: MegaMenuProps) {
  const [activeTab, setActiveTab] = useState<string>(
    megaMenuCategories[0]?.id || ""
  );

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    megaMenuCategories[0]?.id || null
  );

  const [isDesktopOpen, setIsDesktopOpen] = useState(false);

  const [dropdownPosition, setDropdownPosition] =
    useState<DropdownPosition>({
      top: 0,
      right: 0,
      width: 0,
    });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ================= DROPDOWN POSITION =================

  const updateDropdownPosition = () => {
    if (!headerRef?.current || !triggerRef.current) return;

    const headerRect = headerRef.current.getBoundingClientRect();
    const triggerRect = triggerRef.current.getBoundingClientRect();

    const dropdownWidth = Math.min(
      1100,
      window.innerWidth * 0.95
    );

    const availableRight = window.innerWidth - triggerRect.right;
    const maxRight = window.innerWidth - dropdownWidth - 12;

    const right = Math.max(
      12,
      Math.min(availableRight, maxRight)
    );

    setDropdownPosition({
      top: headerRect.bottom,
      right,
      width: dropdownWidth,
    });
  };

  // ================= OPEN / CLOSE =================

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDesktopMenu = () => {
    cancelCloseTimer();
    updateDropdownPosition();
    setIsDesktopOpen(true);
  };

  const scheduleCloseDesktopMenu = () => {
    cancelCloseTimer();

    closeTimerRef.current = setTimeout(() => {
      setIsDesktopOpen(false);
    }, 150);
  };

  // ================= LOCK BACKGROUND SCROLL =================

  useEffect(() => {
    if (!isDesktopOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isDesktopOpen]);

  // ================= UPDATE POSITION =================

  useEffect(() => {
    if (!isDesktopOpen) return;

    const handleResize = () => {
      updateDropdownPosition();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isDesktopOpen]);

  // ================= CLEANUP =================

  useEffect(() => {
    return () => {
      cancelCloseTimer();
    };
  }, []);

  // ================= DESKTOP DROPDOWN =================

  const desktopDropdown =
    headerRef && typeof document !== "undefined"
      ? createPortal(
          <div
            dir="rtl"
            onMouseEnter={openDesktopMenu}
            onMouseLeave={scheduleCloseDesktopMenu}
            onFocus={openDesktopMenu}
            className={`
              fixed
              z-[120]
              flex overflow-hidden
              rounded-bl-[32px] rounded-br-[32px]
              border border-[#F0EBE1]
              bg-white
              shadow-[0_20px_60px_rgba(0,0,0,0.08)]
              dark:bg-[#231511]
              dark:border-[#3c2317]
              dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)]
              transition-[opacity,transform,visibility]
              duration-300
              origin-top
              ${
                isDesktopOpen
                  ? "visible opacity-100 scale-y-100 pointer-events-auto"
                  : "invisible opacity-0 scale-y-95 pointer-events-none"
              }
            `}
            style={{
              top: `${dropdownPosition.top}px`,
              right: `${dropdownPosition.right}px`,
              width: `${dropdownPosition.width}px`,
              height: "min(600px, 80vh)",
            }}
          >
            {/* Right Column: Categories */}
            <div
              dir="ltr"
              className="
                w-[230px] shrink-0
                h-full min-h-0
                py-4 flex flex-col
                bg-[#FDFCFB]
                border-l border-[#F0EBE1]
                dark:bg-[#1A1412]
                dark:border-l-[#3c2317]
                overflow-y-auto
                overscroll-contain
              "
            >
              <div dir="rtl" className="flex flex-col min-h-full">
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
              </div>
            </div>

            {/* Left Column: Category Content */}
            <div
              dir="ltr"
              className="
                flex-1 min-w-0
                h-full min-h-0
                relative
                bg-white dark:bg-[#231511]
                overflow-y-auto
                overscroll-contain
              "
            >
              <div dir="rtl" className="min-h-full">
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
                    <div
                      className="
                        flex items-center gap-3
                        mb-8 pb-4
                        border-b border-[#F0EBE1]
                        dark:border-[#3c2317]
                      "
                    >
                      <div
                        className="
                          w-1.5 h-6
                          bg-[#D4A373]
                          dark:bg-[#C68E58]
                          rounded-full
                        "
                      />

                      <h2
                        className="
                          text-xl font-black
                          text-[#2C1E16]
                          dark:text-white
                        "
                      >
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
                                <h3
                                  className="
                                    font-black text-[15px]
                                    flex items-center gap-2
                                    text-[#4A3022]
                                    dark:text-[#E3C3A4]
                                  "
                                >
                                  <div
                                    className="
                                      w-1.5 h-1.5 rounded-full
                                      bg-[#D4A373]/50
                                      dark:bg-[#C68E58]/50
                                    "
                                  />

                                  {section.title}
                                </h3>

                                <ul className="flex flex-col gap-3">
                                  {section.items?.map((item, itemIdx) => (
                                    <li key={itemIdx}>
                                      <Link
                                        href="/shop"
                                        onClick={() =>
                                          setIsDesktopOpen(false)
                                        }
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
                                        <span
                                          className="
                                            w-1 h-1 rounded-full
                                            transition-colors
                                            bg-gray-200
                                            group-hover/link:bg-[#D4A373]
                                            dark:bg-[#3c2317]
                                            dark:group-hover/link:bg-[#C68E58]
                                          "
                                        />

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
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {/* ================================================== */}
      {/* DESKTOP MEGA MENU TRIGGER */}
      {/* ================================================== */}

      <div
        className="hidden lg:flex h-full items-center"
        onMouseEnter={openDesktopMenu}
        onMouseLeave={scheduleCloseDesktopMenu}
        onFocus={openDesktopMenu}
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            if (isDesktopOpen) {
              setIsDesktopOpen(false);
            } else {
              openDesktopMenu();
            }
          }}
          aria-label="دسته‌بندی کالاها"
          aria-expanded={isDesktopOpen}
          className="
            flex items-center gap-2 pl-3 pr-1 py-1 rounded-full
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
        >
          <div
            className="
              w-7 h-7 rounded-full
              flex items-center justify-center
              shadow-sm text-white
              transition-colors
              bg-[#D4A373]
              dark:bg-[#754e35]
              dark:group-hover:bg-[#C68E58]
            "
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </div>

          <span className="text-[13px]">
            دسته‌بندی کالاها
          </span>

          <ChevronDown
            className={`
              w-3.5 h-3.5
              transition-transform duration-300
              text-[#D4A373]
              dark:text-[#C68E58]
              ${isDesktopOpen ? "rotate-180" : ""}
            `}
          />
        </button>
      </div>

      {/* Portal Dropdown */}
      {desktopDropdown}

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
            <span
              className="
                w-9 h-9 rounded-full
                flex items-center justify-center
                bg-[#D4A373]
                text-white
                dark:bg-[#754e35]
              "
            >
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
          <div
            className="
              mt-3
              rounded-xl
              overflow-hidden
              border border-[#E3C3A4]/40
              bg-white
              dark:bg-[#231511]
              dark:border-[#3c2317]
              shadow-sm
            "
          >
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
                        ${isExpanded ? "rotate-180" : ""}
                      `}
                    />
                  </button>

                  {/* Category Sections */}
                  {isExpanded && (
                    <div
                      className="
                        px-4 pt-2 pb-5
                        bg-[#FCF9F5]
                        dark:bg-[#1A1412]
                      "
                    >
                      {cat.sections?.map((section, sectionIdx) => (
                        <div
                          key={sectionIdx}
                          className="mb-5 last:mb-0"
                        >
                          <h3
                            className="
                              text-xs font-black
                              mb-3
                              flex items-center gap-2
                              text-[#C68E58]
                              dark:text-[#D4A373]
                            "
                          >
                            <span
                              className="
                                w-1.5 h-1.5 rounded-full
                                bg-[#D4A373]
                              "
                            />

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
                                <ChevronLeft
                                  className="
                                    w-3.5 h-3.5 shrink-0
                                    text-[#D4A373]/60
                                  "
                                />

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
          </div>
        )}
      </div>
    </>
  );
}
