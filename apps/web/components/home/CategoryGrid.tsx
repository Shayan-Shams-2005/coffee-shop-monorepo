
"use client";

import { ArrowUpLeft } from "lucide-react";
import Link from "next/link";
import { productCategories } from "../../config/categories";

export function CategoryGrid() {
  return (
    <section
      className="mt-0 mb-10 md:mb-14 px-3 sm:px-4 max-w-7xl mx-auto w-full"
      aria-labelledby="categories-heading"
    >
      {/* Section heading */}
      <div className="mb-6 md:mb-8 flex flex-col items-center text-center">
        <h2
          id="categories-heading"
          className="text-xl sm:text-2xl md:text-3xl
                     font-black text-[#2C1E16] dark:text-white
                     mb-2 md:mb-3 transition-colors"
        >
          دسته‌بندی‌های محصولات
        </h2>

        <p
          className="text-[#8C7A6B] dark:text-[#A1A1A1]
                     max-w-2xl text-xs sm:text-sm md:text-[15px]
                     leading-relaxed transition-colors"
        >
          از بهترین دانه‌های قهوه تا پیشرفته‌ترین تجهیزات دم‌آوری و ظروف سرو؛
          همه آنچه برای خلق یک فنجان بی‌نقص نیاز دارید را اینجا پیدا کنید.
        </p>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {productCategories.map((cat) => {
          const Icon = cat.icon;

          return (
            <Link
              href={cat.href}
              key={cat.id}
              className={`p-5 md:p-6 rounded-[24px] md:rounded-[28px]
                          ${cat.color} ${cat.hoverColor}
                          dark:!bg-[#231511] dark:hover:!bg-[#2D1B15]
                          transition-all duration-300
                          border border-transparent
                          dark:!border-[#3c2317]
                          hover:border-white/50
                          dark:hover:!border-[#C68E58]
                          group cursor-pointer
                          flex flex-col items-center text-center
                          hover:-translate-y-1
                          shadow-sm
                          hover:shadow-[0_15px_30px_rgba(92,64,51,0.08)]
                          dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)]
                          dark:hover:shadow-[0_12px_25px_rgba(198,142,88,0.15)]`}
              aria-label={`مشاهده دسته‌بندی ${cat.title}`}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 md:w-16 md:h-16
                           rounded-2xl bg-white dark:bg-[#C68E58]/10
                           flex items-center justify-center
                           shadow-sm mb-3 md:mb-4
                           group-hover:scale-110 group-hover:shadow-md
                           transition-all duration-500
                           border border-transparent dark:border-[#C68E58]/20"
              >
                <Icon
                  className="w-7 h-7 md:w-8 md:h-8
                             text-[#D4A373] dark:text-[#C68E58]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>

              {/* Title */}
              <h3
                className="text-base md:text-[17px]
                           font-bold text-[#2C1E16]
                           dark:text-[#EAE0D5]
                           mb-2 transition-colors"
              >
                {cat.title}
              </h3>

              {/* Description */}
              <p
                className="text-[#8C7A6B] dark:text-[#A1A1A1]
                           text-xs md:text-[13px]
                           mb-4 md:mb-5 flex-1
                           leading-relaxed transition-colors"
              >
                {cat.desc}
              </p>

              {/* Footer link */}
              <div
                className="w-full flex justify-center mt-auto
                           border-t border-[#8C7A6B]/10
                           dark:border-[#3c2317]
                           pt-3 md:pt-4 transition-colors"
              >
                <div
                  className="flex items-center gap-2
                             text-[#D4A373] dark:text-[#C68E58]
                             text-xs md:text-[13px] font-bold
                             group-hover:text-[#2C1E16]
                             dark:group-hover:text-[#FFD7BA]
                             transition-colors"
                >
                  مشاهده محصولات
                  <ArrowUpLeft
                    className="w-4 h-4"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
