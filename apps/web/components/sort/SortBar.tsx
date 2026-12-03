
"use client";

import { ListFilter } from "lucide-react";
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

  // ابعاد و موقعیت کادر بر حسب پیکسل
  stickyCoverHeight?: number;
  stickyCoverLeft?: number;
  stickyCoverRight?: number;
  stickyCoverBottom?: number;

  // فاصله نمایش کادر نسبت به Sticky شدن
  // مثبت: نمایش زودتر
  // صفر: هم‌زمان با Sticky شدن
  // منفی: نمایش با تأخیر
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

  // نشانگر مستقل از عنصر Sticky
  const sentinelRef = useRef<HTMLDivElement>(null);

  const hasStickyCover = Boolean(
    stickyCoverColor || stickyCoverDarkColor
  );

  const updateStickyState = useCallback(
    (topOffset: number) => {
      const sentinel = sentinelRef.current;

      if (!sentinel) return;

      // موقعیت نشانگر در جریان عادی صفحه
      const sentinelTop = sentinel.getBoundingClientRect().top;

      // مقدار منفی نیز عمداً پشتیبانی می‌شود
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
      {/* نشانگر نامرئی برای تشخیص میزان اسکرول */}
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="h-0 w-full pointer-events-none"
      />

      <div
        style={sortBarStyle}
        className="
          sticky
          z-40
          isolate
          mb-6
          lg:mb-8
          transition-[top]
          duration-500
          ease-in-out
        "
      >
        {hasStickyCover && (
          <div
            aria-hidden="true"
            style={coverStyle}
            className={`
              absolute
              z-0
              pointer-events-none
              ${isSticky ? "opacity-100" : "opacity-0"}
              bg-[var(--sortbar-cover-color)]
              dark:bg-[var(--sortbar-cover-color-dark)]
            `}
          />
        )}

        <div className="relative z-10 bg-white/95 dark:bg-[#1A110F]/95 backdrop-blur-md rounded-[24px] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] border border-[#F5EFE6] dark:border-[#3c2317] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-300">
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto hide-scrollbar w-full sm:w-auto py-1 px-1">
            <div className="flex items-center gap-1 text-sm font-black text-[#3D2616] dark:text-[#EAE0D5] shrink-0 ml-2 transition-colors">
              <ListFilter className="w-5 h-5 text-[#C68E58]" />
              مرتب‌سازی:
            </div>

            {options.map((sort) => (
              <button
                key={sort.id}
                onClick={() => onSortChange(sort.id)}
                className={`text-[12px] sm:text-[13px] font-bold whitespace-nowrap transition-colors ${
                  activeSort === sort.id
                    ? "text-[#C68E58] bg-[#FCF9F5] border border-[#E3C3A4] dark:bg-[#2C1A14] dark:border-[#C68E58] dark:text-[#FFD7BA] px-3 py-1.5 rounded-xl shadow-sm"
                    : "text-[#8C7A6B] hover:text-[#3D2616] dark:text-[#8C7A6B] dark:hover:text-[#EAE0D5] px-3 py-1.5 border border-transparent"
                }`}
              >
                {sort.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto w-full sm:w-auto">
            {children}

            <div className="text-[12px] sm:text-[13px] font-bold text-[#8C7A6B] dark:text-[#EAE0D5] shrink-0 bg-[#FCF9F5] dark:bg-[#231511] px-3 py-2 rounded-xl border border-[#F5EFE6] dark:border-[#3c2317] transition-colors">
              {toFarsiNumber(productCount)} {countLabel}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
