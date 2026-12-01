
"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
} from "lucide-react";
import { productCategories } from "../../config/categories";
import { CategoryProductCard } from "./CategoryProductCard";

const HOME_PRODUCT_LIMIT = 144;

export interface UICategoryProduct {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  categoryId: number | string;
}

const productNames: Record<number, string[]> = {
  1: [
    "قهوه اسپرسو ترکیبی ۷۰/۳۰",
    "دان قهوه عربیکا",
    "قهوه اسپرسو مخصوص",
    "قهوه ترکیبی کلاسیک",
    "قهوه اسپرسو دارک",
    "قهوه مخصوص لاته",
  ],
  2: [
    "قهوه اتیوپی سیدامو",
    "قهوه کلمبیا سوپریمو",
    "قهوه برزیل سانتوس",
    "قهوه کنیا AA",
    "قهوه گواتمالا",
    "قهوه هندوراس",
  ],
  3: [
    "کپسول قهوه اسپرسو",
    "کپسول قهوه کاراملی",
    "کپسول قهوه دارک",
    "کپسول قهوه کلاسیک",
    "کپسول قهوه عربیکا",
    "کپسول قهوه لاته",
  ],
  4: [
    "قهوه فوری گلد",
    "قهوه فوری کلاسیک",
    "قهوه فوری پریمیوم",
    "قهوه فوری اسپرسو",
    "قهوه فوری بدون کافئین",
    "قهوه فوری ملایم",
  ],
  5: [
    "هات چاکلت ویژه",
    "ماسالا چای",
    "پودر شکلات تلخ",
    "وایت چاکلت",
    "پودر چای کرک",
    "هات چاکلت کلاسیک",
  ],
  6: [
    "موکاپات آلومینیومی",
    "قهوه‌ساز دستی",
    "فرنچ پرس شیشه‌ای",
    "کمکس قهوه",
    "قهوه‌ساز دریپ",
    "ایروپرس قهوه",
  ],
  7: [
    "تمپر استیل باریستا",
    "پیچر استیل شیر",
    "ناک باکس قهوه",
    "ترازو دیجیتال قهوه",
    "لولر قهوه",
    "تمپر چوبی باریستا",
  ],
  8: [
    "ماگ سرامیکی قهوه",
    "فنجان اسپرسو",
    "ماگ دوجداره",
    "لیوان قهوه سرامیکی",
    "فنجان کاپوچینو",
    "ماگ مخصوص لاته",
  ],
};

const basePrices: Record<number, number> = {
  1: 450000,
  2: 680000,
  3: 390000,
  4: 280000,
  5: 290000,
  6: 1250000,
  7: 480000,
  8: 250000,
};

const coffeeVariants = [
  "۲۵۰ گرمی",
  "۵۰۰ گرمی",
  "۱ کیلویی",
];

const equipmentVariants = [
  "مدل کوچک",
  "مدل متوسط",
  "مدل حرفه‌ای",
];

function getProductImage(productId: string): string {
  let hash = 0;

  for (let i = 0; i < productId.length; i++) {
    hash = (hash * 31 + productId.charCodeAt(i)) | 0;
  }

  const folderNumber = (Math.abs(hash) % 5) + 1;

  return `/p${folderNumber}/1.jpg`;
}

function createMockProducts(): UICategoryProduct[] {
  const products: UICategoryProduct[] = [];

  for (let categoryId = 1; categoryId <= 8; categoryId++) {
    const names = productNames[categoryId] ?? [];
    const basePrice = basePrices[categoryId] ?? 0;

    const variants =
      categoryId <= 5 ? coffeeVariants : equipmentVariants;

    names.forEach((name, index) => {
      variants.forEach((variant, variantIndex) => {
        const productIndex = index * 3 + variantIndex;

        const id = `${categoryId}${String(
          productIndex + 1
        ).padStart(3, "0")}`;

        const priceMultiplier =
          variantIndex === 0
            ? 1
            : variantIndex === 1
              ? 1.65
              : 2.8;

        const price = Math.round(
          (basePrice +
            index * (categoryId <= 5 ? 35000 : 120000)) *
            priceMultiplier
        );

        const hasDiscount = productIndex % 2 === 0;

        products.push({
          id,
          name: `${name} - ${variant}`,
          image: getProductImage(id),
          price,
          originalPrice: hasDiscount
            ? Math.round((price * 1.15) / 1000) * 1000
            : undefined,
          categoryId,
        });
      });
    });
  }

  return products.slice(0, HOME_PRODUCT_LIMIT);
}

const mockProducts = createMockProducts();

export function CategoryGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  const [activeCategoryId, setActiveCategoryId] = useState<
    number | string
  >(productCategories[0]?.id ?? "");

  const [isAtRight, setIsAtRight] = useState(true);
  const [isAtLeft, setIsAtLeft] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const activeCategory = productCategories.find(
    (category) =>
      String(category.id) === String(activeCategoryId)
  );

  const activeProducts = mockProducts.filter(
    (product) =>
      String(product.categoryId) === String(activeCategoryId)
  );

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

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    isScrolling.current = false;
    container.scrollLeft = 0;

    requestAnimationFrame(handleScroll);
  }, [activeCategoryId]);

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

  if (!activeCategory) return null;

  return (
    <section className="mt-8 mb-0 w-full max-w-[1440px] mx-auto px-3 sm:px-6">
      <div
        className="
          relative overflow-hidden
          rounded-[22px] md:rounded-[28px]
          p-3 sm:p-4 md:p-5 lg:p-6

          bg-[#E8D2B8]
          dark:bg-[#302119]

          border border-[#D6B895]
          dark:border-[#533A2B]

          shadow-[0_8px_28px_rgba(115,76,43,0.12)]
          dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]

          transition-colors duration-500
        "
      >
        {/* Background Decoration */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0 pointer-events-none
            bg-[radial-gradient(ellipse_at_top_left,_rgba(255,255,255,0.35),_transparent_60%)]
            dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(166,105,64,0.24),_transparent_60%)]
          "
        />

        {/* Repeating Telegram-style coffee doodle pattern */}
        <svg
          aria-hidden="true"
          className="
            absolute inset-0 z-0 h-full w-full
            pointer-events-none
            text-[#805638]/[0.16]
            dark:text-[#D6A477]/[0.17]
            opacity-70
          "
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="coffee-doodle-pattern"
              x="0"
              y="0"
              width="116"
              height="104"
              patternUnits="userSpaceOnUse"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Coffee bean */}
                <g transform="translate(19 22) rotate(-28)">
                  <ellipse cx="0" cy="0" rx="6" ry="9" />
                  <path d="M-3 -7 C4 -3 -4 3 3 7" />
                </g>

                {/* Small espresso cup */}
                <g transform="translate(77 17) rotate(8)">
                  <path d="M-8 -3 H6 L5 6 Q-1 10 -7 6 Z" />
                  <path d="M6 -1 H9 Q13 0 10 4 H6" />
                  <path d="M-10 9 H8" />
                  <path d="M-3 -7 C-6 -10 -1 -11 -3 -14" />
                </g>

                {/* Takeaway coffee cup */}
                <g transform="translate(43 75) rotate(-9)">
                  <path d="M-6 -8 H7 L5 8 H-4 Z" />
                  <path d="M-7 -8 H8" />
                  <path d="M-3 -12 H4" />
                  <path d="M-1 -15 C-4 -18 1 -19 -1 -22" />
                </g>

                {/* Tiny coffee bean */}
                <g transform="translate(96 76) rotate(32) scale(.72)">
                  <ellipse cx="0" cy="0" rx="6" ry="9" />
                  <path d="M-3 -7 C4 -3 -4 3 3 7" />
                </g>

                {/* Coffee aroma / steam */}
                <g transform="translate(15 91)">
                  <path d="M0 5 C-5 0 5 -2 0 -8" />
                  <path d="M8 5 C3 0 13 -2 8 -8" />
                </g>

                {/* Small coffee leaf */}
                <g transform="translate(78 49) rotate(35)">
                  <path d="M-9 0 C-5 -10 7 -10 10 0 C5 9 -5 9 -9 0 Z" />
                  <path d="M-8 1 L9 -1 M-2 0 L-4 -5 M3 -1 L5 -5" />
                </g>

                {/* Small decorative sparkles */}
                <path d="M49 18 V24 M46 21 H52" />
                <path d="M106 42 V48 M103 45 H109" />
                <path d="M25 55 V60 M22.5 57.5 H27.5" />
                <circle cx="55" cy="91" r="1.8" />
              </g>
            </pattern>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill="url(#coffee-doodle-pattern)"
          />
        </svg>

        <div
          className="relative z-10 flex flex-col gap-3 mb-4 md:mb-5"
          dir="rtl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
              <div
                className="
                  w-8 h-8 sm:w-10 sm:h-10 shrink-0
                  rounded-xl flex items-center justify-center
                  bg-[#D5B895] text-[#70462C]
                  dark:bg-[#4A3023] dark:text-[#D9A16C]
                "
              >
                <Coffee
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  strokeWidth={2.3}
                />
              </div>

              <div className="min-w-0">
                <h2
                  className="
                    text-[13px] sm:text-lg md:text-2xl
                    font-black text-[#593A28]
                    dark:text-[#E6C7A8]
                    tracking-tight whitespace-nowrap
                  "
                >
                  دسته‌بندی محصولات
                </h2>

                <p className="hidden sm:block text-[11px] text-[#8D7058] dark:text-[#C1A58D] mt-0.5">
                  انتخاب از میان محصولات متنوع نئو کافه
                </p>
              </div>
            </div>

            {/* Navigation and View All */}
            <div className="flex items-center justify-end gap-1 sm:gap-3 shrink-0">
              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scroll("right")}
                  disabled={!isMounted || isAtRight}
                  aria-label="رفتن به محصولات قبلی"
                  className={`
                    w-9 h-9 rounded-full flex items-center justify-center
                    transition-all border
                    ${
                      !isMounted || isAtRight
                        ? "bg-[#E0C8AE] border-[#D6B895] text-[#A99585] dark:bg-[#523729] dark:border-[#76533B] dark:text-[#C2A184] cursor-default"
                        : "bg-[#F9F1E7] border-[#D6B895] text-[#795034] hover:bg-white dark:bg-[#684832] dark:border-[#8B654A] dark:text-[#F5E5D2] dark:hover:bg-[#79563F] shadow-sm active:scale-95 cursor-pointer"
                    }
                  `}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scroll("left")}
                  disabled={!isMounted || isAtLeft}
                  aria-label="رفتن به محصولات بعدی"
                  className={`
                    w-9 h-9 rounded-full flex items-center justify-center
                    transition-all border
                    ${
                      !isMounted || isAtLeft
                        ? "bg-[#E0C8AE] border-[#D6B895] text-[#A99585] dark:bg-[#523729] dark:border-[#76533B] dark:text-[#C2A184] cursor-default"
                        : "bg-[#F9F1E7] border-[#D6B895] text-[#795034] hover:bg-white dark:bg-[#684832] dark:border-[#8B654A] dark:text-[#F5E5D2] dark:hover:bg-[#79563F] shadow-sm active:scale-95 cursor-pointer"
                    }
                  `}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <Link
                href={activeCategory.href}
                className="
                  flex items-center justify-center gap-0.5
                  px-2 py-1 sm:px-3 sm:py-1.5
                  rounded-full transition-colors
                  whitespace-nowrap text-[9px] sm:text-[11px] md:text-xs
                  font-bold

                  bg-[#F9F1E7] text-[#795034]
                  hover:bg-white

                  dark:bg-[#684832] dark:text-[#F5E5D2]
                  dark:hover:bg-[#79563F]
                "
              >
                مشاهده همه
                <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Category Tabs */}
          <div
            className="
              flex items-center gap-2 overflow-x-auto
              scrollbar-hide pb-1
            "
          >
            {productCategories.map((category) => {
              const isActive =
                String(category.id) === String(activeCategoryId);

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setActiveCategoryId(category.id)
                  }
                  className={`
                    shrink-0 rounded-full
                    px-3 sm:px-4 py-1.5 sm:py-2
                    text-[10px] sm:text-xs font-bold
                    border transition-all duration-200 cursor-pointer

                    ${
                      isActive
                        ? "bg-[#B7835B] text-white border-[#B7835B] shadow-sm dark:bg-[#4F2D1E] dark:text-[#F1D1B0] dark:border-[#75472F]"
                        : "bg-[#F9F1E7] text-[#79583F] border-[#D6B895] hover:border-[#A87950] hover:bg-white dark:bg-[#684832] dark:text-[#F5E5D2] dark:border-[#8B654A] dark:hover:border-[#A77D5A] dark:hover:bg-[#79563F]"
                    }
                  `}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          {/* Active Category Description */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] sm:text-xs text-[#795C44] dark:text-[#C1A58D]">
              {activeCategory.desc}
            </p>

            <span className="text-[10px] sm:text-xs font-bold text-[#70462C] dark:text-[#D9A778] whitespace-nowrap">
              {activeProducts.length.toLocaleString("fa-IR")} محصول
            </span>
          </div>
        </div>

        {/* Products Slider */}
        <div className="relative z-10 -mx-1 px-1">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="
              flex flex-nowrap items-stretch
              gap-1.5 md:gap-2
              overflow-x-auto overflow-y-hidden
              hide-scrollbar snap-x snap-mandatory
              py-1
            "
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {activeProducts.map((product) => (
              <CategoryProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="relative z-10 flex md:hidden justify-center items-center gap-3 mt-3">
          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!isMounted || isAtRight}
            aria-label="رفتن به محصولات قبلی"
            className={`
              w-8 h-8 rounded-full flex items-center justify-center
              border transition-all

              ${
                !isMounted || isAtRight
                  ? "bg-[#E0C8AE] border-[#D6B895] text-[#A99585] dark:bg-[#523729] dark:border-[#76533B] dark:text-[#C2A184] cursor-default"
                  : "bg-[#F9F1E7] text-[#795034] border-[#D6B895] shadow-sm active:scale-95 cursor-pointer dark:bg-[#684832] dark:text-[#F5E5D2] dark:border-[#8B654A] dark:hover:bg-[#79563F]"
              }
            `}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!isMounted || isAtLeft}
            aria-label="رفتن به محصولات بعدی"
            className={`
              w-8 h-8 rounded-full flex items-center justify-center
              border transition-all

              ${
                !isMounted || isAtLeft
                  ? "bg-[#E0C8AE] border-[#D6B895] text-[#A99585] dark:bg-[#523729] dark:border-[#76533B] dark:text-[#C2A184] cursor-default"
                  : "bg-[#F9F1E7] text-[#795034] border-[#D6B895] shadow-sm active:scale-95 cursor-pointer dark:bg-[#684832] dark:text-[#F5E5D2] dark:border-[#8B654A] dark:hover:bg-[#79563F]"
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
