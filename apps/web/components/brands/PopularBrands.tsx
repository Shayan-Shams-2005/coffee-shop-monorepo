
"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Sparkles,
} from "lucide-react";

import { BrandCard } from "./BrandCard";
import { PublicBrandApi } from "./api";
import { UIBrandGroup } from "./types";

const HOME_GROUP_LIMIT = 10;
const HOME_BRAND_LIMIT = 16;
const BRAND_SLIDER_HEIGHT = 176;

export function PopularBrands() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  const [groups, setGroups] = useState<UIBrandGroup[]>([]);
  const [activeGroupId, setActiveGroupId] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [isAtRight, setIsAtRight] = useState(true);
  const [isAtLeft, setIsAtLeft] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    let ignore = false;

    const loadBrands = async () => {
      try {
        setIsLoading(true);

        const result = await PublicBrandApi.getGroupsWithBrands(
          1,
          HOME_GROUP_LIMIT
        );

        if (ignore) return;

        setGroups(result.items);

        if (result.items[0]) {
          setActiveGroupId(result.items[0].id);
        }
      } catch (error) {
        console.error("Failed to load popular brands:", error);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    loadBrands();

    return () => {
      ignore = true;
    };
  }, []);

  const activeGroup = groups.find(
    (group) => group.id === activeGroupId
  );

  const activeBrands = (activeGroup?.brands || []).slice(
    0,
    HOME_BRAND_LIMIT
  );

  const checkScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    const currentScroll = Math.abs(Math.round(scrollLeft));

    setIsAtRight(currentScroll <= 5);
    setIsAtLeft(
      currentScroll + clientWidth >= scrollWidth - 5
    );
  }, []);

  useEffect(() => {
    setIsMounted(true);

    const container = scrollRef.current;
    if (!container) return;

    container.scrollLeft = 0;
    checkScroll();

    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(container);

    window.addEventListener("resize", checkScroll);

    const timeout = setTimeout(checkScroll, 150);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", checkScroll);
      clearTimeout(timeout);
    };
  }, [checkScroll]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    isScrolling.current = false;
    container.scrollLeft = 0;

    requestAnimationFrame(checkScroll);
  }, [activeGroupId, checkScroll]);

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
    const gap = parseFloat(style.columnGap) || 16;
    const cardWidth = card.offsetWidth + gap;

    const maxScroll = container.scrollWidth - container.clientWidth;
    const currentAbs = Math.abs(container.scrollLeft);

    let targetAbs = currentAbs;

    if (direction === "left") {
      targetAbs =
        Math.ceil((currentAbs + 1) / cardWidth) * cardWidth;
    } else {
      targetAbs =
        Math.floor((currentAbs - 1) / cardWidth) * cardWidth;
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
        checkScroll();
      }
    };

    requestAnimationFrame(animateScroll);
  };

  if (isLoading) {
    return (
      <section className="my-12 md:my-16 w-full min-w-0 max-w-[1440px] mx-auto px-3 sm:px-6">
        <div className="w-full min-w-0 h-[220px] rounded-[26px] bg-[#FFF9F0] dark:bg-[#17100C] border border-[#F0DFC9] dark:border-[#493124] flex items-center justify-center">
          <div className="w-8 h-8 border-[3px] border-[#B98556] dark:border-[#A66B42] border-t-transparent rounded-full animate-spin" />
        </div>
      </section>
    );
  }

  if (groups.length === 0) return null;

  return (
    <section className="my-12 md:my-16 w-full min-w-0 max-w-[1440px] mx-auto px-3 sm:px-6">
      <div
        className="
          relative w-full min-w-0 overflow-hidden
          rounded-[26px] md:rounded-[32px]
          p-4 sm:p-5 md:p-6 lg:p-7

          bg-gradient-to-br
          from-[#FFF9F0] via-[#FFF3E3] to-[#F6E5CE]
          dark:from-[#241811] dark:via-[#1B110C] dark:to-[#110B08]

          border border-[#F0DFC9]
          dark:border-[#493124]

          shadow-[0_12px_38px_rgba(174,130,82,0.08)]
          dark:shadow-[0_12px_38px_rgba(0,0,0,0.38)]

          transition-colors duration-500
        "
      >
        {/* Decorative Background Glows */}
        <div
          aria-hidden="true"
          className="
            absolute -top-28 -left-20
            w-72 h-72 rounded-full
            bg-[radial-gradient(circle,rgba(233,196,151,0.22),transparent_70%)]
            dark:bg-[radial-gradient(circle,rgba(139,79,43,0.18),transparent_70%)]
            pointer-events-none
          "
        />

        <div
          aria-hidden="true"
          className="
            absolute -bottom-32 -right-20
            w-80 h-80 rounded-full
            bg-[radial-gradient(circle,rgba(219,180,133,0.16),transparent_70%)]
            dark:bg-[radial-gradient(circle,rgba(91,47,25,0.24),transparent_70%)]
            pointer-events-none
          "
        />

        {/* Premium Coffee & Brand Pattern */}
        <svg
          aria-hidden="true"
          className="
            absolute inset-0 z-0
            w-full h-full
            text-[#A87549]
            dark:text-[#C58B5A]
            opacity-[0.14]
            dark:opacity-[0.15]
            pointer-events-none
          "
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="popular-brands-premium-pattern"
              x="0"
              y="0"
              width="220"
              height="190"
              patternUnits="userSpaceOnUse"
            >
              {/* Large Coffee Bean */}
              <g transform="translate(24 22) rotate(-32)">
                <path
                  d="M0 -17 C-12 -17 -17 -5 -14 7 C-11 20 1 24 11 15 C22 5 15 -14 0 -17Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M-9 -12 C-3 -5 3 6 8 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Small Coffee Bean */}
              <g transform="translate(164 30) rotate(25) scale(.7)">
                <path
                  d="M0 -17 C-12 -17 -17 -5 -14 7 C-11 20 1 24 11 15 C22 5 15 -14 0 -17Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M-9 -12 C-3 -5 3 6 8 17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Coffee Leaf */}
              <g transform="translate(93 25) rotate(-35)">
                <path
                  d="M0 25 C-25 8 -20 -15 0 -24 C20 -15 25 8 0 25Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path
                  d="M0 25 Q-2 0 0 -24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M0 9 L-10 -1 M0 0 L10 -10 M0 16 L9 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </g>

              {/* Premium Brand Seal */}
              <g transform="translate(184 112)">
                <circle
                  cx="0"
                  cy="0"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeDasharray="1.5 3"
                />
                <path
                  d="M0 -8 L2.5 -2.5 L8 0 L2.5 2.5 L0 8 L-2.5 2.5 L-8 0 L-2.5 -2.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>

              {/* Fine Geometric Lines */}
              <path
                d="M43 83 L67 107 L43 131"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                opacity="0.8"
              />

              <path
                d="M54 83 L78 107 L54 131"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
                opacity="0.55"
              />

              {/* Small Botanical Branch */}
              <g transform="translate(112 143) rotate(28)">
                <path
                  d="M0 20 Q0 0 0 -20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M0 7 Q-17 -2 -15 -13 Q-3 -12 0 7Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M0 -3 Q17 -12 15 -22 Q3 -20 0 -3Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </g>

              {/* Decorative Dotted Details */}
              <g fill="currentColor">
                <circle cx="72" cy="24" r="1.5" />
                <circle cx="82" cy="24" r="1" />
                <circle cx="92" cy="24" r="1.5" />

                <circle cx="27" cy="157" r="1.5" />
                <circle cx="37" cy="157" r="1" />
                <circle cx="47" cy="157" r="1.5" />

                <circle cx="145" cy="78" r="1.2" />
                <circle cx="153" cy="86" r="1.2" />
                <circle cx="145" cy="94" r="1.2" />
              </g>

              {/* Tiny Sparkle */}
              <g
                transform="translate(85 160)"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path d="M0 -8 L2 0 L0 8 L-2 0Z" />
                <path d="M-8 0 L0 -2 L8 0 L0 2Z" />
              </g>

              {/* Decorative Arc */}
              <path
                d="M132 174 A25 25 0 0 1 182 174"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="2 4"
              />
            </pattern>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill="url(#popular-brands-premium-pattern)"
          />
        </svg>

        <div className="relative z-10 w-full min-w-0" dir="rtl">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="
                  w-11 h-11 sm:w-12 sm:h-12 shrink-0
                  rounded-2xl
                  flex items-center justify-center

                  bg-[#EBD3B5]
                  text-[#68472F]

                  dark:bg-[#A66B42]
                  dark:text-[#21130D]

                  shadow-[0_5px_15px_rgba(174,130,82,0.12)]
                  dark:shadow-[0_5px_18px_rgba(0,0,0,0.35)]
                "
              >
                <Award className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2
                    className="
                      text-lg sm:text-xl md:text-2xl
                      font-black tracking-tight
                      text-[#513521]
                      dark:text-[#F1E0CE]
                      whitespace-nowrap
                    "
                  >
                    برندهای محبوب
                  </h2>

                  <Sparkles className="w-4 h-4 text-[#B98556] dark:text-[#C58B5A]" />
                </div>

                <p className="hidden sm:block text-[11px] sm:text-xs text-[#806044] dark:text-[#A98C75] mt-1">
                  انتخابی از برترین برندهای نئو کافه
                </p>
              </div>
            </div>

            {/* Navigation and View All */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scroll("right")}
                  disabled={!isMounted || isAtRight}
                  aria-label="رفتن به برندهای قبلی"
                  className={`
                    w-9 h-9 rounded-xl
                    flex items-center justify-center
                    border transition-all duration-200
                    ${
                      !isMounted || isAtRight
                        ? "bg-[#F3E4D1] border-[#E8D2B8] text-[#A98A6B] dark:bg-[#302017] dark:border-[#493124] dark:text-[#70513A] cursor-default"
                        : "bg-[#F3E4D1] border-[#E3C9AA] text-[#68472F] hover:bg-[#EBD3B5] hover:border-[#B98556] dark:bg-[#302016] dark:border-[#65432D] dark:text-[#E2BD99] dark:hover:bg-[#493020] shadow-sm active:scale-95 cursor-pointer"
                    }
                  `}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scroll("left")}
                  disabled={!isMounted || isAtLeft}
                  aria-label="رفتن به برندهای بعدی"
                  className={`
                    w-9 h-9 rounded-xl
                    flex items-center justify-center
                    border transition-all duration-200
                    ${
                      !isMounted || isAtLeft
                        ? "bg-[#F3E4D1] border-[#E8D2B8] text-[#A98A6B] dark:bg-[#302017] dark:border-[#493124] dark:text-[#70513A] cursor-default"
                        : "bg-[#F3E4D1] border-[#E3C9AA] text-[#68472F] hover:bg-[#EBD3B5] hover:border-[#B98556] dark:bg-[#302016] dark:border-[#65432D] dark:text-[#E2BD99] dark:hover:bg-[#493020] shadow-sm active:scale-95 cursor-pointer"
                    }
                  `}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <Link
                href="/brands"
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
                "
              >
                همه برندها
                <ChevronLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Brand Group Tabs */}
          <div
            className="
              flex flex-wrap content-start items-start gap-2
              h-[76px] min-h-[76px] max-h-[76px]
              overflow-hidden
              mb-5
            "
          >
            {groups.map((group) => {
              const isActive = group.id === activeGroupId;

              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  aria-pressed={isActive}
                  className={`
                    h-8 shrink-0
                    px-4 rounded-lg
                    text-[10px] sm:text-xs font-bold
                    border transition-all duration-200
                    cursor-pointer

                    ${
                      isActive
                        ? "bg-[#B98556] text-[#FFFCF6] border-[#B98556] shadow-sm hover:bg-[#A87549] dark:bg-[#B7835B] dark:text-[#21150F] dark:border-[#B7835B]"
                        : "bg-[#F7EBDD] text-[#72543B] border-[#E8D5BE] hover:border-[#C99A6B] hover:text-[#513521] hover:bg-[#F0DFC9] dark:bg-[#2B1D14] dark:text-[#C4A88D] dark:border-[#493124] dark:hover:border-[#A66B42] dark:hover:text-[#F0D2B1] dark:hover:bg-[#382419]"
                    }
                  `}
                >
                  {group.name}
                </button>
              );
            })}
          </div>

          {/* Active Group Info */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-5 h-px bg-[#B98556] dark:bg-[#A66B42]" />
              <p className="text-[10px] sm:text-xs font-medium text-[#72543B] dark:text-[#A98C75] truncate">
                {activeGroup?.name
                  ? `برندهای گروه ${activeGroup.name}`
                  : "برندهای منتخب نئو کافه"}
              </p>
            </div>

            <span className="shrink-0 text-[10px] sm:text-xs font-bold text-[#805638] dark:text-[#C58B5A]">
              {activeBrands.length.toLocaleString("fa-IR")} برند
            </span>
          </div>
        </div>

        {/* Brands Slider */}
        <div
          className="
            relative z-10
            w-full min-w-0
            -mx-1 px-1
            h-[176px]
            min-h-[176px]
            max-h-[176px]
            overflow-hidden
            flex-none
          "
          style={{
            height: BRAND_SLIDER_HEIGHT,
            minHeight: BRAND_SLIDER_HEIGHT,
            maxHeight: BRAND_SLIDER_HEIGHT,
          }}
        >
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="
              flex flex-nowrap items-center
              gap-3 sm:gap-4
              w-full min-w-0
              h-full
              min-h-0
              max-h-full
              overflow-x-auto overflow-y-hidden
              hide-scrollbar snap-x snap-mandatory
              py-2
            "
            style={{
              height: BRAND_SLIDER_HEIGHT,
              minHeight: 0,
              maxHeight: BRAND_SLIDER_HEIGHT,
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {activeBrands.length === 0 ? (
              <div className="w-full h-full shrink-0 flex items-center justify-center text-[#72543B] dark:text-[#A98C75] font-bold text-sm">
                هیچ برندی در این گروه ثبت نشده است.
              </div>
            ) : (
              activeBrands.map((brand) => (
                <BrandCard key={brand.id} brand={brand} />
              ))
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="relative z-10 flex md:hidden justify-center items-center gap-3 mt-3">
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!isMounted || isAtRight}
            aria-label="رفتن به برندهای قبلی"
            className={`
              w-9 h-9 rounded-xl
              flex items-center justify-center
              border transition-all
              ${
                !isMounted || isAtRight
                  ? "bg-[#F3E4D1] border-[#E8D2B8] text-[#A98A6B] dark:bg-[#302017] dark:border-[#493124] dark:text-[#70513A] cursor-default"
                  : "bg-[#F3E4D1] border-[#E3C9AA] text-[#68472F] shadow-sm hover:bg-[#EBD3B5] active:scale-95 dark:bg-[#302016] dark:border-[#65432D] dark:text-[#E2BD99] cursor-pointer"
              }
            `}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!isMounted || isAtLeft}
            aria-label="رفتن به برندهای بعدی"
            className={`
              w-9 h-9 rounded-xl
              flex items-center justify-center
              border transition-all
              ${
                !isMounted || isAtLeft
                  ? "bg-[#F3E4D1] border-[#E8D2B8] text-[#A98A6B] dark:bg-[#302017] dark:border-[#493124] dark:text-[#70513A] cursor-default"
                  : "bg-[#F3E4D1] border-[#E3C9AA] text-[#68472F] shadow-sm hover:bg-[#EBD3B5] active:scale-95 dark:bg-[#302016] dark:border-[#65432D] dark:text-[#E2BD99] cursor-pointer"
              }
            `}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
