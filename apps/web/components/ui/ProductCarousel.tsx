
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Sparkles,
} from "lucide-react";

interface ProductCarouselProps {
  title: string;
  viewAllLink: string;
  children: React.ReactNode;
}

export function ProductCarousel({
  title,
  viewAllLink,
  children,
}: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  const [isAtRight, setIsAtRight] = useState(true);
  const [isAtLeft, setIsAtLeft] = useState(false);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const currentScroll = Math.abs(scrollLeft);

    setIsAtRight(currentScroll <= 5);
    setIsAtLeft(
      currentScroll + clientWidth >= scrollWidth - 5
    );
  };

  useEffect(() => {
    handleScroll();

    const container = scrollRef.current;

    const resizeObserver = container
      ? new ResizeObserver(handleScroll)
      : null;

    if (container && resizeObserver) {
      resizeObserver.observe(container);
    }

    window.addEventListener("resize", handleScroll);

    return () => {
      resizeObserver?.disconnect();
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

    const maxScroll =
      container.scrollWidth - container.clientWidth;

    const currentAbs = Math.abs(container.scrollLeft);

    let targetAbs = currentAbs;

    if (direction === "left") {
      targetAbs =
        Math.ceil((currentAbs + 1) / cardWidth) * cardWidth;
    } else {
      targetAbs =
        Math.floor((currentAbs - 1) / cardWidth) * cardWidth;
    }

    targetAbs = Math.max(
      0,
      Math.min(targetAbs, maxScroll)
    );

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

  const buttonBase =
    "w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200";

  const disabledButton =
    "bg-[#F3E4D1] border-[#E8D2B8] text-[#A98A6B] dark:bg-[#302017] dark:border-[#493124] dark:text-[#70513A] cursor-default";

  const activeButton =
    "bg-[#F9F1E7] border-[#D6B895] text-[#795034] hover:bg-white hover:border-[#B98556] dark:bg-[#302016] dark:border-[#65432D] dark:text-[#E2BD99] dark:hover:bg-[#493020] dark:hover:border-[#A66B42] shadow-sm active:scale-95 cursor-pointer";

  return (
    <section className="my-12 md:my-16 w-full max-w-[1440px] mx-auto px-3 sm:px-6">
      <div
        className="
          relative overflow-hidden
          rounded-[22px] md:rounded-[28px]
          p-3 sm:p-4 md:p-5 lg:p-6

          bg-gradient-to-br
          from-[#FFF9F0] via-[#FFF3E3] to-[#F6E5CE]
          dark:from-[#241811] dark:via-[#1B110C] dark:to-[#110B08]

          border border-[#F0DFC9]
          dark:border-[#493124]

          shadow-[0_8px_28px_rgba(115,76,43,0.10)]
          dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]

          transition-colors duration-500
        "
      >
        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="
            absolute -top-28 -left-20
            w-72 h-72 rounded-full
            bg-[radial-gradient(circle,rgba(233,196,151,0.25),transparent_70%)]
            dark:bg-[radial-gradient(circle,rgba(139,79,43,0.18),transparent_70%)]
            pointer-events-none
          "
        />

        <div
          aria-hidden="true"
          className="
            absolute -bottom-32 -right-20
            w-80 h-80 rounded-full
            bg-[radial-gradient(circle,rgba(219,180,133,0.18),transparent_70%)]
            dark:bg-[radial-gradient(circle,rgba(91,47,25,0.22),transparent_70%)]
            pointer-events-none
          "
        />

        {/* Coffee Pattern */}
        <svg
          aria-hidden="true"
          className="
            absolute inset-0 z-0
            w-full h-full
            text-[#A87549]
            dark:text-[#C58B5A]
            opacity-[0.10]
            dark:opacity-[0.13]
            pointer-events-none
          "
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="product-carousel-coffee-pattern"
              x="0"
              y="0"
              width="150"
              height="130"
              patternUnits="userSpaceOnUse"
            >
              {/* Coffee Bean */}
              <g transform="translate(24 25) rotate(-32)">
                <path
                  d="M0 -15 C-11 -15 -15 -4 -12 7 C-9 18 1 21 10 13 C19 5 13 -12 0 -15Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M-8 -10 C-3 -4 3 6 7 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
              </g>

              {/* Coffee Leaf */}
              <g transform="translate(105 24) rotate(35)">
                <path
                  d="M0 19 C-19 7 -16 -12 0 -19 C16 -12 19 7 0 19Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 19 Q-1 0 0 -19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>

              {/* Decorative Seal */}
              <g transform="translate(112 95)">
                <circle
                  cx="0"
                  cy="0"
                  r="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.7"
                  strokeDasharray="1.5 3"
                />
                <path
                  d="M0 -5 L1.5 -1.5 L5 0 L1.5 1.5 L0 5 L-1.5 1.5 L-5 0 L-1.5 -1.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                />
              </g>

              {/* Dots */}
              <g fill="currentColor">
                <circle cx="65" cy="72" r="1.4" />
                <circle cx="73" cy="72" r="1" />
                <circle cx="81" cy="72" r="1.4" />
                <circle cx="34" cy="112" r="1.2" />
                <circle cx="42" cy="112" r="1" />
              </g>

              {/* Sparkle */}
              <g
                transform="translate(45 88)"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M0 -6 L1.5 0 L0 6 L-1.5 0Z" />
                <path d="M-6 0 L0 -1.5 L6 0 L0 1.5Z" />
              </g>
            </pattern>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill="url(#product-carousel-coffee-pattern)"
          />
        </svg>

        <div className="relative z-10" dir="rtl">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div
                className="
                  w-9 h-9 sm:w-11 sm:h-11 shrink-0
                  rounded-xl sm:rounded-2xl
                  flex items-center justify-center

                  bg-[#EBD3B5]
                  text-[#68472F]

                  dark:bg-[#A66B42]
                  dark:text-[#21130D]

                  shadow-[0_5px_15px_rgba(174,130,82,0.12)]
                  dark:shadow-[0_5px_18px_rgba(0,0,0,0.35)]
                "
              >
                <Award className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2
                    className="
                      text-base sm:text-lg md:text-2xl
                      font-black tracking-tight
                      text-[#513521]
                      dark:text-[#F1E0CE]
                      truncate
                    "
                  >
                    {title}
                  </h2>

                  <Sparkles className="w-4 h-4 shrink-0 text-[#B98556] dark:text-[#C58B5A]" />
                </div>

                <p className="hidden sm:block text-[11px] sm:text-xs text-[#806044] dark:text-[#A98C75] mt-1">
                  انتخابی از محصولات ویژه نئو کافه
                </p>
              </div>
            </div>

            {/* Navigation and View All */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scroll("right")}
                  disabled={isAtRight}
                  aria-label="رفتن به محصولات قبلی"
                  className={`${buttonBase} ${
                    isAtRight ? disabledButton : activeButton
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scroll("left")}
                  disabled={isAtLeft}
                  aria-label="رفتن به محصولات بعدی"
                  className={`${buttonBase} ${
                    isAtLeft ? disabledButton : activeButton
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <Link
                href={viewAllLink}
                className="
                  inline-flex items-center justify-center gap-1
                  px-3 py-2 sm:px-4
                  rounded-xl

                  bg-[#B98556]
                  text-[#FFFCF6]
                  hover:bg-[#A87549]

                  dark:bg-[#A66B42]
                  dark:text-[#1B100B]
                  dark:hover:bg-[#C18453]

                  text-[10px] sm:text-xs font-bold
                  whitespace-nowrap
                  transition-all duration-200
                  shadow-sm
                  group
                "
              >
                مشاهده همه
                <ChevronLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Products Slider */}
          <div className="relative -mx-1 px-1">
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="
                flex flex-nowrap items-stretch
                gap-1.5 md:gap-2
                overflow-x-auto overflow-y-hidden
                hide-scrollbar
                snap-x snap-mandatory
                py-2
              "
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {children}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="relative z-10 flex md:hidden justify-center items-center gap-3 mt-3">
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={isAtRight}
              aria-label="رفتن به محصولات قبلی"
              className={`${buttonBase} ${
                isAtRight ? disabledButton : activeButton
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={isAtLeft}
              aria-label="رفتن به محصولات بعدی"
              className={`${buttonBase} ${
                isAtLeft ? disabledButton : activeButton
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
