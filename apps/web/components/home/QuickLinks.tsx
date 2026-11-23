
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutGrid, X, ChevronLeft } from "lucide-react";
import { quickLinksData } from "../../config/quick-links";

export interface MenuSection {
  title: string;
  items: string[];
}

export interface MenuCategory {
  id: string;
  title: string;
  sections: MenuSection[];
}

export const megaMenuCategories: MenuCategory[] = [
  {
    id: "coffee-types",
    title: "قهوه (ترکیبی و دمی)",
    sections: [
      {
        title: "قهوه اسپرسو",
        items: [
          "پیشنهاد شده برای اسپرسو",
          "پیشنهادات ترکیبی",
          "کافئین بالا",
          "تلخ ترین",
          "خیلی تلخ نباشه",
          "بدون ترشی",
        ],
      },
      {
        title: "قهوه فرانسه",
        items: [
          "پیشنهاد شده برای فرانسه",
          "عطری و گلی میوه ای",
          "کافئین بالا",
          "خیلی تلخ نباشه",
          "بدون ترشی",
        ],
      },
      {
        title: "قهوه ترک",
        items: [
          "قهوه ترک تازه دارک فول کافئین",
          "قهوه ترک تازه مدیوم",
          "قهوه ترک روبوستا لایت",
        ],
      },
      {
        title: "قهوه دمی",
        items: ["پیشنهاد شده برای دمی", "اسپشیالیتی", "پریمیوم", "اقتصادی"],
      },
      {
        title: "قهوه های ترکیبی",
        items: [
          "۱۰۰٪ عربیکا",
          "۷۰٪ عربیکا ۳۰٪ روبوستا",
          "۵۰٪ عربیکا ۵۰٪ روبوستا",
          "۴۰٪ عربیکا ۶۰٪ روبوستا",
          "۳۰٪ عربیکا ۷۰٪ روبوستا",
          "۱۰۰٪ روبوستا",
        ],
      },
      {
        title: "نوع دان و ویژگی‌ها",
        items: [
          "قهوه عربیکا",
          "قهوه روبوستا",
          "قهوه های اسپشیالیتی",
          "قهوه های پرمیوم",
          "پرکافئین ها و تلخ ها",
          "قهوه سبز (خام)",
        ],
      },
    ],
  },
  {
    id: "single-origin",
    title: "قهوه تک خاستگاه، غیرترکیبی",
    sections: [
      {
        title: "آمریکای لاتین",
        items: [
          "برزیل",
          "کلمبیا",
          "گواتمالا",
          "السالوادور",
          "پرو",
          "هندوراس",
          "سانتوس سرادو",
        ],
      },
      {
        title: "آفریقا",
        items: [
          "اتیوپی",
          "کنیا",
          "اوگاندا",
          "کامرون",
          "ساحل عاج",
          "اسپشیالیتی یرگاچف",
        ],
      },
      {
        title: "آسیا و سایر",
        items: ["سوماترا", "اندونزی", "ویتنام", "هند", "قهوه دیکف"],
      },
    ],
  },
  {
    id: "instant-capsule",
    title: "کپسول و قهوه فوری",
    sections: [
      {
        title: "قهوه فوری",
        items: [
          "گلد برزیل",
          "کلاسیک هند",
          "گلد اکوادور",
          "اسپرسو فوری",
          "کاکائودارها",
        ],
      },
      {
        title: "کپسول قهوه",
        items: ["کپسول قهوه مشکی", "کپسول قهوه سبز"],
      },
    ],
  },
  {
    id: "tea-powders",
    title: "چای و محصولات پودری",
    sections: [
      {
        title: "چای ها",
        items: [
          "چای گل",
          "چای ماسالا",
          "چای کرک",
          "چای سبز",
          "چای سفید",
          "چای ساشه ای",
        ],
      },
      {
        title: "محصولات پودری و افزودنی",
        items: ["هات شکلات", "کافی میت", "پودر کاکائو"],
      },
    ],
  },
  {
    id: "coffee-makers",
    title: "قهوه ساز ها",
    sections: [
      {
        title: "دستگاهی و برقی",
        items: [
          "اسپرسوساز برقی",
          "قهوه ساز فرانسه",
          "قهوه ساز کپسولی",
          "قهوه جوش خانگی",
        ],
      },
      {
        title: "دم‌آوری دستی (غوطه‌وری و فیلتری)",
        items: ["فرنچ پرس", "کمکس", "V60", "سایفون", "ایروپرس", "نانوپرسو"],
      },
      {
        title: "دم‌آوری سنتی و مسافرتی",
        items: ["موکاپات", "قهوه جوش ترک", "قهوه ساز مسافرتی"],
      },
    ],
  },
  {
    id: "accessories",
    title: "اکسسوری و ابزار دم آوری",
    sections: [
      {
        title: "ابزار باریستا و بارتندر",
        items: ["مادلر", "استرینر", "شیکر قهوه", "جیجر", "بارمت", "تال اسپون"],
      },
      {
        title: "ابزار اسپرسو ماشین",
        items: [
          "تمپ مت",
          "فانل",
          "لوازم نظافت",
          "نیدل",
          "پورتا فیلتر",
          "ناک باکس",
          "پاک اسکرین",
          "تمپر",
          "کف ساز شیر",
          "پیچر شیر",
        ],
      },
      {
        title: "ترازو و فیلتر",
        items: [
          "ترازو قهوه",
          "فیلتر قهوه ساز فرانسه",
          "فیلتر سایفون",
          "فیلتر V60",
        ],
      },
      {
        title: "آسیاب قهوه",
        items: ["آسیاب قهوه برقی", "آسیاب قهوه دستی"],
      },
    ],
  },
  {
    id: "serve-ware",
    title: "ظروف پذیرایی",
    sections: [
      {
        title: "انواع ماگ",
        items: ["ماگ سرامیکی", "ماگ استیل", "ماگ مسافرتی"],
      },
      {
        title: "انواع فنجان",
        items: ["فنجان اسپرسو", "فنجان لانگو", "فنجان نسپرسو", "فنجان چای"],
      },
      {
        title: "سرو و پذیرایی",
        items: ["لیوان باریستا", "قاشق کاپینگ", "بشقاب", "سینی سرو"],
      },
    ],
  },
  {
    id: "brands",
    title: "برند ها",
    sections: [
      {
        title: "برندهای محبوب قهوه",
        items: [
          "استارباکس",
          "ایلی",
          "لاوازا",
          "جاکوبز",
          "نسپرسو",
          "نسکافه",
          "دولچه گوستو",
          "دیویدوف",
          "مولیناری",
          "سگافردو زانتی",
        ],
      },
      {
        title: "سایر برندهای قهوه",
        items: [
          "علی‌کافه",
          "تورابیکا",
          "مزتا",
          "نستله",
          "بلمیو",
          "تیمز",
          "جنوا",
          "موونا",
          "توگنانا",
        ],
      },
      {
        title: "برندهای تجهیزات و اکسسوری",
        items: ["بیالتی", "هاریو", "واکاکو", "استنلی", "اسمگ", "کاراجا", "گتر"],
      },
    ],
  },
];

const DEFAULT_THEME = {
  light:
    "bg-amber-50 border-amber-200 text-amber-600 group-hover:border-amber-400 group-hover:shadow-[0_4px_10px_rgba(217,119,6,0.15)]",
  dark: "dark:from-[#451A03] dark:to-[#290F02] dark:border-[#78350F] dark:text-[#FDE68A]",
  darkHover:
    "dark:group-hover:from-[#78350F] dark:group-hover:border-[#F59E0B] dark:group-hover:text-[#FEF3C7] dark:group-hover:shadow-[0_4px_12px_rgba(245,158,11,0.25)]",
  textHover: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
};

const ITEM_COLORS = [
  DEFAULT_THEME,
  {
    light:
      "bg-emerald-50 border-emerald-200 text-emerald-600 group-hover:border-emerald-400 group-hover:shadow-[0_4px_10px_rgba(16,185,129,0.15)]",
    dark: "dark:from-[#022C22] dark:to-[#021A14] dark:border-[#065F46] dark:text-[#A7F3D0]",
    darkHover:
      "dark:group-hover:from-[#065F46] dark:group-hover:border-[#10B981] dark:group-hover:text-[#D1FAE5] dark:group-hover:shadow-[0_4px_12px_rgba(16,185,129,0.25)]",
    textHover: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    light:
      "bg-rose-50 border-rose-200 text-rose-600 group-hover:border-rose-400 group-hover:shadow-[0_4px_10px_rgba(225,29,72,0.15)]",
    dark: "dark:from-[#4C0519] dark:to-[#2E030F] dark:border-[#881337] dark:text-[#FECDD3]",
    darkHover:
      "dark:group-hover:from-[#881337] dark:group-hover:border-[#F43F5E] dark:group-hover:text-[#FFE4E6] dark:group-hover:shadow-[0_4px_12px_rgba(244,63,94,0.25)]",
    textHover: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
  },
  {
    light:
      "bg-blue-50 border-blue-200 text-blue-600 group-hover:border-blue-400 group-hover:shadow-[0_4px_10px_rgba(37,99,235,0.15)]",
    dark: "dark:from-[#172554] dark:to-[#0F172A] dark:border-[#1E40AF] dark:text-[#BFDBFE]",
    darkHover:
      "dark:group-hover:from-[#1E40AF] dark:group-hover:border-[#3B82F6] dark:group-hover:text-[#DBEAFE] dark:group-hover:shadow-[0_4px_12px_rgba(59,130,246,0.25)]",
    textHover: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
  },
  {
    light:
      "bg-purple-50 border-purple-200 text-purple-600 group-hover:border-purple-400 group-hover:shadow-[0_4px_10px_rgba(147,51,234,0.15)]",
    dark: "dark:from-[#3B0764] dark:to-[#280547] dark:border-[#581C87] dark:text-[#E9D5FF]",
    darkHover:
      "dark:group-hover:from-[#581C87] dark:group-hover:border-[#9333EA] dark:group-hover:text-[#F3E8FF] dark:group-hover:shadow-[0_4px_12px_rgba(147,51,234,0.25)]",
    textHover: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
  },
  {
    light:
      "bg-orange-50 border-orange-200 text-orange-600 group-hover:border-orange-400 group-hover:shadow-[0_4px_10px_rgba(234,88,12,0.15)]",
    dark: "dark:from-[#431407] dark:to-[#2A0C04] dark:border-[#7C2D12] dark:text-[#FED7AA]",
    darkHover:
      "dark:group-hover:from-[#7C2D12] dark:group-hover:border-[#F97316] dark:group-hover:text-[#FFEDD5] dark:group-hover:shadow-[0_4px_12px_rgba(249,115,22,0.25)]",
    textHover: "group-hover:text-orange-600 dark:group-hover:text-orange-400",
  },
  {
    light:
      "bg-teal-50 border-teal-200 text-teal-600 group-hover:border-teal-400 group-hover:shadow-[0_4px_10px_rgba(13,148,136,0.15)]",
    dark: "dark:from-[#042F2E] dark:to-[#021A1A] dark:border-[#0F766E] dark:text-[#99F6E4]",
    darkHover:
      "dark:group-hover:from-[#0F766E] dark:group-hover:border-[#14B8A6] dark:group-hover:text-[#CCFBF1] dark:group-hover:shadow-[0_4px_12px_rgba(20,184,166,0.25)]",
    textHover: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    light:
      "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-600 group-hover:border-fuchsia-400 group-hover:shadow-[0_4px_10px_rgba(217,70,239,0.15)]",
    dark: "dark:from-[#4A044E] dark:to-[#2D0230] dark:border-[#701A75] dark:text-[#F5D0FE]",
    darkHover:
      "dark:group-hover:from-[#701A75] dark:group-hover:border-[#D946EF] dark:group-hover:text-[#FAE8FF] dark:group-hover:shadow-[0_4px_12px_rgba(217,70,239,0.25)]",
    textHover: "group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-400",
  },
];

export function QuickLinks() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lock background scrolling while the modal is open.
  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const hasViewAllInConfig = quickLinksData.some(
    (link) =>
      link.title === "مشاهده همه" ||
      link.href === "/all" ||
      String(link.id) === "all"
  );

  return (
    <section
      className="mb-8 mt-6 w-full sm:mb-12 sm:mt-8"
      aria-label="لینک‌های دسترسی سریع"
      dir="rtl"
    >
      {/* Quick links horizontal list */}
      <nav
        className="
          mx-auto flex max-w-[1440px] snap-x snap-mandatory
          flex-nowrap items-start justify-start gap-4
          overflow-x-auto overscroll-x-contain
          px-4 py-4 sm:gap-6 sm:px-6 md:gap-8 lg:gap-10
          [-webkit-overflow-scrolling:touch]
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
        aria-label="دسته‌بندی‌های سریع"
      >
        {quickLinksData.map((link, index) => {
          const Icon = link.icon;
          const theme = ITEM_COLORS[index % ITEM_COLORS.length] ?? DEFAULT_THEME;

          const isViewAll =
            link.title === "مشاهده همه" ||
            link.href === "/all" ||
            String(link.id) === "all";

          const innerContent = (
            <>
              <div
                className={`
                  flex h-[56px] w-[56px] items-center justify-center
                  rounded-full border transition-all duration-300
                  group-hover:-translate-y-1
                  dark:bg-gradient-to-b
                  dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_2px_8px_rgba(0,0,0,0.3)]
                  sm:h-[60px] sm:w-[60px]
                  md:h-[52px] md:w-[52px]
                  ${theme.light} ${theme.dark} ${theme.darkHover}
                `}
              >
                <Icon
                  className="h-6 w-6 transition-colors sm:h-6 sm:w-6"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>

              <span
                className={`
                  line-clamp-2 w-full text-center
                  text-[11px] font-bold leading-5
                  text-[#5C4033] transition-colors
                  dark:text-[#EAE0D5]
                  sm:text-xs
                  ${theme.textHover}
                `}
              >
                {link.title}
              </span>
            </>
          );

          if (isViewAll) {
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="
                  group flex w-[76px] shrink-0 snap-start
                  cursor-pointer flex-col items-center gap-2
                  rounded-xl px-1 py-1
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-amber-500
                  sm:w-[84px] sm:gap-2.5
                  md:w-[75px]
                "
                title="مشاهده همه دسته‌بندی‌ها"
              >
                {innerContent}
              </button>
            );
          }

          return (
            <Link
              href={link.href}
              key={link.id}
              className="
                group flex w-[76px] shrink-0 snap-start
                flex-col items-center gap-2 rounded-xl px-1 py-1
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-amber-500
                sm:w-[84px] sm:gap-2.5
                md:w-[75px]
              "
              title={`رفتن به دسته‌بندی ${link.title}`}
            >
              {innerContent}
            </Link>
          );
        })}

        {!hasViewAllInConfig && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="
              group flex w-[76px] shrink-0 snap-start
              cursor-pointer flex-col items-center gap-2
              rounded-xl px-1 py-1
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-amber-500
              sm:w-[84px] sm:gap-2.5
              md:w-[75px]
            "
            title="مشاهده همه دسته‌بندی‌ها"
          >
            <div
              className={`
                flex h-[56px] w-[56px] items-center justify-center
                rounded-full border transition-all duration-300
                group-hover:-translate-y-1
                dark:bg-gradient-to-b
                dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_2px_8px_rgba(0,0,0,0.3)]
                sm:h-[60px] sm:w-[60px]
                md:h-[52px] md:w-[52px]
                ${DEFAULT_THEME.light} ${DEFAULT_THEME.dark} ${DEFAULT_THEME.darkHover}
              `}
            >
              <LayoutGrid
                className="h-6 w-6"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            <span
              className={`
                w-full text-center text-[11px] font-bold leading-5
                text-[#5C4033] dark:text-[#EAE0D5]
                sm:text-xs ${DEFAULT_THEME.textHover}
              `}
            >
              مشاهده همه
            </span>
          </button>
        )}
      </nav>

      {/* All categories modal */}
      {isModalOpen && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-black/65 backdrop-blur-sm
            sm:p-4
          "
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-links-modal-title"
            className="
              flex h-[100dvh] max-h-[100dvh] w-full
              flex-col overflow-hidden
              rounded-none bg-[#FCF9F5] shadow-2xl
              dark:bg-[#1A110F]
              sm:h-[90vh] sm:max-h-[850px] sm:max-w-6xl
              sm:rounded-[24px]
            "
          >
            {/* Modal header */}
            <div
              className="
                flex shrink-0 items-center justify-between
                gap-3 border-b border-[#E3C3A4]/30
                px-4 py-4
                dark:border-[#3c2317]
                sm:px-6 sm:py-5
              "
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-7 w-1.5 shrink-0 rounded-full bg-[#C68E58] sm:h-8 sm:w-2" />

                <h3
                  id="quick-links-modal-title"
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
                onClick={() => setIsModalOpen(false)}
                className="
                  flex h-11 w-11 shrink-0 items-center justify-center
                  rounded-full transition-colors
                  hover:bg-black/5 active:bg-black/10
                  dark:hover:bg-white/10
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-amber-500
                "
                aria-label="بستن پنجره"
              >
                <X className="h-6 w-6 text-[#5C4033] dark:text-[#EAE0D5]" />
              </button>
            </div>

            {/* Modal content */}
            <div
              className="
                min-h-0 flex-1 overflow-y-auto
                overscroll-contain px-4 py-5
                [-webkit-overflow-scrolling:touch]
                sm:px-6 sm:py-7 md:px-8
              "
            >
              <div
                className="
                  grid grid-cols-1 gap-x-8 gap-y-7
                  sm:grid-cols-2 sm:gap-y-9
                  lg:grid-cols-3 xl:grid-cols-4
                "
              >
                {megaMenuCategories.map((category) => (
                  <div
                    key={category.id}
                    className="flex min-w-0 flex-col gap-4 sm:gap-5"
                  >
                    <h4
                      className="
                        inline-flex items-center gap-2
                        border-b border-[#E3C3A4]/30 pb-3
                        text-sm font-black text-[#3D2616]
                        dark:border-[#3c2317] dark:text-[#EAE0D5]
                        sm:text-base
                      "
                    >
                      <span className="h-4 w-1.5 shrink-0 rounded-full bg-[#C68E58]" />
                      {category.title}
                    </h4>

                    <div className="flex flex-col gap-5 sm:gap-6">
                      {category.sections.map((section, sectionIndex) => (
                        <div
                          key={`${category.id}-${sectionIndex}`}
                          className="flex flex-col gap-2.5"
                        >
                          <h5
                            className="
                              text-xs font-bold text-[#C68E58]
                              dark:text-[#D4A373]
                              sm:text-[13px]
                            "
                          >
                            {section.title}
                          </h5>

                          <ul className="flex flex-col gap-1">
                            {section.items.map((item, itemIndex) => (
                              <li key={`${category.id}-${sectionIndex}-${itemIndex}`}>
                                <Link
                                  href={`/category/${category.id}`}
                                  onClick={() => setIsModalOpen(false)}
                                  className="
                                    flex min-h-10 items-center gap-2
                                    rounded-lg px-2 py-2
                                    text-xs font-medium
                                    text-[#8C7A6B]
                                    transition-colors
                                    hover:bg-amber-50 hover:text-[#3D2616]
                                    dark:text-[#A89F91]
                                    dark:hover:bg-white/5
                                    dark:hover:text-[#FFD7BA]
                                    sm:min-h-9 sm:text-[12px]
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
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
