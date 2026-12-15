
"use client";

import { ListFilter, SlidersHorizontal, Package } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface SortOption {
  id: string;
  label: string;
}

interface SortBarProps {
  activeSort: string;
  onSortChange: (sort: any) => void;
  productCount: number;
  options: SortOption[];
  countLabel?: string;
  children?: React.ReactNode;

  stickyCoverColor?: string;
  stickyCoverDarkColor?: string;

  stickyCoverHeight?: number;
  stickyCoverLeft?: number;
  stickyCoverRight?: number;
  stickyCoverBottom?: number;

  stickyCoverPreload?: number;

  initialTop?: string;
  stickyTop?: string;
}

const toFarsiNumber = (num: number | string) => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  return num
    .toString()
    .replace(/\d/g, (x) => farsiDigits[parseInt(x)] || x);
};

export function SortBar({
  activeSort,
  onSortChange,
  productCount,
  options,
  countLabel = "کالا",
  children,
  stickyCoverColor,
  stickyCoverDarkColor,
  stickyCoverHeight = 110,
  stickyCoverLeft = 0,
  stickyCoverRight = 0,
  stickyCoverBottom = 2,
  stickyCoverPreload = 0,
  stickyTop = "calc(var(--header-sticky-offset, 112px) + 4px)",
}: SortBarProps) {
  const [isSticky, setIsSticky] = useState(false);

  const sentinelRef = useRef<HTMLDivElement>(null);

  const hasStickyCover = Boolean(
    stickyCoverColor || stickyCoverDarkColor
  );

  const updateStickyState = useCallback(
    (topOffset: number) => {
      const sentinel = sentinelRef.current;

      if (!sentinel) return;

      const sentinelTop = sentinel.getBoundingClientRect().top;
      const threshold = topOffset + stickyCoverPreload;

      const shouldShowCover = sentinelTop <= threshold;

      setIsSticky((previous) =>
        previous === shouldShowCover ? previous : shouldShowCover
      );
    },
    [stickyCoverPreload]
  );

  useEffect(() => {
    const probe = document.createElement("div");

    probe.style.position = "fixed";
    probe.style.top = stickyTop;
    probe.style.left = "0";
    probe.style.width = "1px";
    probe.style.height = "1px";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";

    document.body.appendChild(probe);

    let animationFrameId = 0;
    let topOffset = 0;

    const updateTopOffset = () => {
      const computedTop = window.getComputedStyle(probe).top;
      const parsedTop = Number.parseFloat(computedTop);

      topOffset = Number.isFinite(parsedTop) ? parsedTop : 0;
    };

    const handleScroll = () => {
      if (animationFrameId) return;

      animationFrameId = window.requestAnimationFrame(() => {
        updateStickyState(topOffset);
        animationFrameId = 0;
      });
    };

    const handleResize = () => {
      updateTopOffset();
      updateStickyState(topOffset);
    };

    updateTopOffset();
    updateStickyState(topOffset);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }

      probe.remove();
    };
  }, [stickyTop, updateStickyState]);

  const sortBarStyle = {
    top: stickyTop,
    "--sortbar-cover-color": stickyCoverColor || "transparent",
    "--sortbar-cover-color-dark":
      stickyCoverDarkColor || stickyCoverColor || "transparent",
  } as React.CSSProperties;

  const coverStyle: React.CSSProperties = {
    height: `${Math.max(0, stickyCoverHeight)}px`,
    left: `${stickyCoverLeft}px`,
    right: `${stickyCoverRight}px`,
    bottom: `calc(100% - ${stickyCoverBottom}px)`,
    borderRadius: 0,
  };

  return (
    <>
      {/* Sticky Sentinel */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="h-0 w-full pointer-events-none"
      />

      <div
        style={sortBarStyle}
        className="
          sticky z-40 isolate
          mb-6 lg:mb-8
          transition-[top] duration-500 ease-in-out
        "
      >
        {/* Sticky Background Cover */}
        {hasStickyCover && (
          <div
            aria-hidden="true"
            style={coverStyle}
            className={`
              absolute z-0 pointer-events-none
              transition-opacity duration-300
              ${isSticky ? "opacity-100" : "opacity-0"}
              bg-[var(--sortbar-cover-color)]
              dark:bg-[var(--sortbar-cover-color-dark)]
            `}
          />
        )}

        {/* Main Toolbar */}
        <div
          className="
            relative z-10
            w-full min-w-0
            rounded-[22px]
            border border-[#E9D7C4] dark:border-[#3B2921]
            bg-[#FCF9F5]/95 dark:bg-[#1E1511]/95
            backdrop-blur-xl
            shadow-[0_6px_24px_rgba(91,58,35,0.055)]
            dark:shadow-[0_8px_28px_rgba(0,0,0,0.28)]
            p-3 sm:p-4
            transition-all duration-300
          "
        >
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3 xl:gap-5">

            {/* Sorting Section */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0 flex-1">

              {/* Sorting Title */}
              <div className="flex items-center gap-2 shrink-0">
                <div
                  className="
                    w-9 h-9 rounded-xl
                    flex items-center justify-center
                    bg-[#F3E6D7] dark:bg-[#35241B]
                    border border-[#E9D7C4] dark:border-[#493023]
                  "
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#A96F43] dark:text-[#D6A477]" />
                </div>

                <div className="flex flex-col gap-0.5">
                  <span className="text-[12px] sm:text-[13px] font-black text-[#4A3022] dark:text-[#F0E3D8]">
                    مرتب‌سازی
                  </span>

                  <span className="text-[9px] font-medium text-[#A18B79] dark:text-[#A99585]">
                    ترتیب نمایش محصولات
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-8 bg-[#E9D7C4] dark:bg-[#493023] shrink-0" />

              {/* Sort Options */}
              <div
                className="
                  flex items-center gap-1.5
                  w-full min-w-0
                  overflow-x-auto hide-scrollbar
                  py-1 px-0.5
                "
              >
                {options.map((sort) => {
                  const isActive = activeSort === sort.id;

                  return (
                    <button
                      key={sort.id}
                      type="button"
                      onClick={() => onSortChange(sort.id)}
                      aria-pressed={isActive}
                      className={`
                        relative shrink-0
                        px-3.5 py-2
                        rounded-xl
                        text-[11px] sm:text-[12px]
                        font-bold whitespace-nowrap
                        border
                        transition-all duration-200
                        ${
                          isActive
                            ? `
                              bg-[#A96F43] dark:bg-[#C68E58]
                              text-white dark:text-[#21150F]
                              border-[#A96F43] dark:border-[#C68E58]
                              shadow-[0_3px_10px_rgba(169,111,67,0.2)]
                            `
                            : `
                              bg-transparent
                              text-[#8C7562] dark:text-[#B9A392]
                              border-transparent
                              hover:bg-[#F3E6D7] hover:text-[#76563F]
                              dark:hover:bg-[#35241B] dark:hover:text-[#E0AD7D]
                            `
                        }
                      `}
                    >
                      {sort.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Section */}
            <div className="
              flex flex-wrap items-center
              gap-2 sm:gap-3
              pt-2 xl:pt-0
              border-t border-[#E9D7C4]/70 dark:border-[#3B2921]
              xl:border-t-0
              shrink-0
            ">
              {children}

              {/* Product Count */}
              <div
                className="
                  inline-flex items-center gap-2
                  min-h-[40px]
                  px-3 py-2
                  rounded-xl
                  bg-[#F5EBDD] dark:bg-[#2A1D17]
                  border border-[#E9D7C4] dark:border-[#493023]
                  transition-colors duration-300
                "
              >
                <div className="
                  w-7 h-7 rounded-lg
                  flex items-center justify-center
                  bg-white/80 dark:bg-[#3A281E]
                ">
                  <Package className="w-3.5 h-3.5 text-[#A96F43] dark:text-[#D6A477]" />
                </div>

                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] text-[#9A806B] dark:text-[#A99585] font-bold">
                    تعداد نتایج
                  </span>

                  <span className="text-[11px] font-black text-[#4A3022] dark:text-[#F0E3D8] tabular-nums">
                    {toFarsiNumber(productCount)} {countLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
