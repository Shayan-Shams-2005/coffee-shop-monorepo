
import Link from "next/link";
import { Plus, ChevronLeft } from "lucide-react";

export function ProductsHeader() {
  return (
    <div
      className="
        relative mb-8 overflow-hidden
        rounded-[22px]
        border border-[#EAD8C5] dark:border-[#38251D]
        bg-gradient-to-l from-[#F5E9DC] via-[#FCF9F5] to-[#FCF9F5]
        dark:from-[#291B15] dark:via-[#1F1713] dark:to-[#1A1412]
      "
    >
      {/* Subtle Background Decoration */}
      <div className="absolute -left-16 -top-24 w-72 h-72 rounded-full bg-[#D6A477]/10 dark:bg-[#C68E58]/[0.06] blur-3xl pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-5 py-6 sm:px-7 sm:py-7">

        {/* Page Information */}
        <div className="min-w-0">

          {/* Breadcrumb */}
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-x-2 gap-y-2 mb-4"
          >
            <Link
              href="/"
              className="
                text-[11px] font-black tracking-[1.5px]
                text-[#A77A56] dark:text-[#C68E58]
                hover:text-[#754B30] dark:hover:text-[#E5B98F]
                transition-colors
              "
            >
              NEO CAFE
            </Link>

            <span className="text-[#C68E58]/60 text-xs">/</span>

            <Link
              href="/admin"
              className="
                text-xs font-semibold
                text-[#A18B79] dark:text-[#A99585]
                hover:text-[#754B30] dark:hover:text-[#E5B98F]
                transition-colors
              "
            >
              پنل مدیریت
            </Link>

            <span className="text-[#C68E58]/60 text-xs">/</span>

            <Link
              href="/admin/products"
              aria-current="page"
              className="
                text-xs font-extrabold
                text-[#754B30] dark:text-[#E8C3A2]
                hover:text-[#A96F43] dark:hover:text-[#F0D2B7]
                transition-colors
              "
            >
              مدیریت محصولات
            </Link>
          </nav>

          {/* Description */}
          <div className="flex items-center gap-3">
            <span className="w-[3px] h-9 rounded-full bg-[#C68E58]" />

            <div>
              <p className="text-sm sm:text-[15px] font-bold text-[#4A3022] dark:text-[#F0E3D8]">
                افزودن، ویرایش و مدیریت محصولات فروشگاه
              </p>

            </div>
          </div>
        </div>

        {/* Add Product Button */}
        <Link
          href="/admin/products/edit"
          className="
            group relative flex shrink-0 items-center justify-center gap-3
            w-full sm:w-auto
            px-5 py-3
            rounded-xl
            bg-[#A96F43] hover:bg-[#925B34]
            dark:bg-[#C68E58] dark:hover:bg-[#D49A65]
            text-white dark:text-[#21150F]
            text-sm font-bold
            shadow-[0_4px_14px_rgba(169,111,67,0.18)]
            dark:shadow-[0_4px_14px_rgba(0,0,0,0.18)]
            transition-colors duration-200
            active:scale-[0.98]
          "
        >
          <span className="
            flex items-center justify-center
            w-8 h-8 rounded-lg
            bg-white/15 dark:bg-black/10
          ">
            <Plus className="w-4 h-4" strokeWidth={2.5} />
          </span>

          <span>افزودن محصول جدید</span>

          <ChevronLeft
            className="
              w-4 h-4 opacity-60
              group-hover:-translate-x-1
              transition-transform duration-200
            "
          />
        </Link>
      </div>
    </div>
  );
}
