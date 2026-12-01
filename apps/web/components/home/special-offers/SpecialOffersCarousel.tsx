
"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { CountdownTimer } from "./CountDownTimer";

export function SpecialOffersCarousel({
  children,
}: {
  children: React.ReactNode;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  const [isAtRight, setIsAtRight] = useState(true);
  const [isAtLeft, setIsAtLeft] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const currentScroll = Math.abs(scrollLeft);

    setIsAtRight(currentScroll <= 5);
    setIsAtLeft(currentScroll + clientWidth >= scrollWidth - 5);
  };

  useEffect(() => {
    setIsMounted(true);
    handleScroll();

    const container = scrollRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver(handleScroll);
    resizeObserver.observe(container);

    window.addEventListener("resize", handleScroll);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;

    if (
      !container ||
      !container.firstElementChild ||
      isScrolling.current
    ) {
      return;
    }

    isScrolling.current = true;

    const card = container.firstElementChild as HTMLElement;
    const style = window.getComputedStyle(container);
    const gap = parseFloat(style.columnGap) || 8;
    const cardWidth = card.offsetWidth + gap;

    const maxScroll = container.scrollWidth - container.clientWidth;
    const currentAbs = Math.abs(container.scrollLeft);

    let targetAbs = currentAbs;

    if (direction === "left") {
      targetAbs = Math.ceil((currentAbs + 1) / cardWidth) * cardWidth;
    } else {
      targetAbs = Math.floor((currentAbs - 1) / cardWidth) * cardWidth;
    }

    targetAbs = Math.max(0, Math.min(targetAbs, maxScroll));

    const sign = container.scrollLeft > 0 ? 1 : -1;
    const targetPos = targetAbs * sign;

    container.style.scrollSnapType = "none";

    const startPos = container.scrollLeft;
    const duration = 400;
    const startTime = performance.now();

    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);

      container.scrollLeft =
        startPos + (targetPos - startPos) * ease;

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        container.style.scrollSnapType = "";
        isScrolling.current = false;
        handleScroll();
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <section className="mt-8 mb-0 w-full max-w-[1440px] mx-auto px-3 sm:px-6">
      <div
        className="relative overflow-hidden rounded-[22px] md:rounded-[28px] p-3 sm:p-4 md:p-5 lg:p-6
                   bg-gradient-to-br from-[#C68E58] via-[#D5A777] to-[#E3C3A4]
                   dark:from-[#4A1515] dark:via-[#7A2818] dark:to-[#2B0C0C]
                   shadow-[0_12px_30px_rgba(198,142,88,0.18)]
                   dark:shadow-[0_12px_30px_rgba(0,0,0,0.4)]
                   transition-colors duration-500"
      >
        <div
          className="absolute inset-0 opacity-[0.1] dark:opacity-[0.05]
                     bg-[radial-gradient(circle_at_center,_white_2.5px,_transparent_2.5px)]
                     bg-[size:24px_24px] pointer-events-none"
        />

        {/* Header: title and countdown on the right, arrows and offers link on the left */}
        <div
          className="relative z-10 flex items-center justify-between gap-2 sm:gap-3 mb-3 md:mb-5"
          dir="rtl"
        >
          {/* Right: title and countdown */}
          <div className="min-w-0 flex items-center justify-start gap-2 sm:gap-3">
            <div className="flex items-center justify-start gap-1.5 sm:gap-3 shrink-0">
              <Flame
                className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 shrink-0
                           text-[#D95D39] dark:text-[#FF6B4A]
                           drop-shadow-md"
                strokeWidth={2.5}
              />

              <h2
                className="text-[12px] sm:text-lg md:text-2xl lg:text-3xl
                           font-black text-white dark:text-[#FFD7BA]
                           tracking-tight whitespace-nowrap"
              >
                تخفیف‌های ویژه
              </h2>
            </div>

            <div className="flex items-center justify-center min-w-0">
              <CountdownTimer />
            </div>
          </div>

          {/* Left: arrows and offers link */}
          <div className="min-w-0 flex items-center justify-end gap-1 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!isMounted || isAtRight}
                aria-label="رفتن به محصولات قبلی"
                className={`w-9 h-9 rounded-full flex items-center justify-center
                            transition-all border ${
                              !isMounted || isAtRight
                                ? "bg-white/40 border-white/20 text-[#8C5E33]/40 dark:bg-black/20 dark:border-white/5 dark:text-white/20 cursor-default"
                                : "bg-white border-white text-[#C68E58] hover:bg-[#FCF9F5] dark:bg-black/40 dark:border-[#FFD7BA]/30 dark:text-[#FFD7BA] dark:hover:bg-black/60 dark:hover:border-[#FFD7BA] shadow-sm active:scale-95 cursor-pointer"
                            }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!isMounted || isAtLeft}
                aria-label="رفتن به محصولات بعدی"
                className={`w-9 h-9 rounded-full flex items-center justify-center
                            transition-all border ${
                              !isMounted || isAtLeft
                                ? "bg-white/40 border-white/20 text-[#8C5E33]/40 dark:bg-black/20 dark:border-white/5 dark:text-white/20 cursor-default"
                                : "bg-white border-white text-[#C68E58] hover:bg-[#FCF9F5] dark:bg-black/40 dark:border-[#FFD7BA]/30 dark:text-[#FFD7BA] dark:hover:bg-black/60 dark:hover:border-[#FFD7BA] shadow-sm active:scale-95 cursor-pointer"
                            }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <Link
              href="/offers"
              className="flex items-center justify-center gap-0.5
                         px-2 py-1 sm:px-3 sm:py-1.5
                         rounded-full shadow-sm transition-colors
                         whitespace-nowrap text-[9px] sm:text-[11px] md:text-xs
                         font-bold
                         bg-white text-[#8C5E33]
                         hover:bg-[#FCF9F5] hover:text-[#C68E58]
                         dark:bg-black/40 dark:text-[#FFD7BA]
                         dark:hover:bg-black/60
                         dark:border dark:border-[#FFD7BA]/30
                         dark:hover:border-[#FFD7BA]"
            >
              مشاهده تخفیف‌ها
              <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Only this area scrolls horizontally */}
        <div className="relative z-10 -mx-1 px-1">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex flex-nowrap items-stretch gap-1.5 md:gap-2
                       overflow-x-auto overflow-y-hidden
                       hide-scrollbar snap-x snap-mandatory py-1"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
