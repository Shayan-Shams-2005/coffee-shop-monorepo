
import Link from "next/link";
import {
  Plus,
  ChevronLeft,
  Package,
} from "lucide-react";

export function ProductsHeader() {
  return (
    <section
      dir="rtl"
      className="
        relative mb-8 overflow-hidden
        rounded-[24px]
        border border-[#E9D7C4] dark:border-[#3B2921]
        bg-gradient-to-l from-[#F4E6D7] via-[#FCF9F5] to-[#FCF9F5]
        dark:from-[#2A1C16] dark:via-[#211713] dark:to-[#1A1412]
        shadow-[0_4px_20px_rgba(91,58,35,0.04)]
        dark:shadow-[0_4px_20px_rgba(0,0,0,0.12)]
      "
    >
      {/* Background Decoration */}
      <div className="absolute -left-20 -top-28 w-80 h-80 rounded-full bg-[#D6A477]/10 dark:bg-[#C68E58]/[0.07] blur-3xl pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-5 py-6 sm:px-8 sm:py-7">

        {/* Page Information */}
        <div className="min-w-0">

          {/* Breadcrumb */}
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 mb-5"
          >
            <Link
              href="/"
              className="
                text-[10px] font-black tracking-[1.4px]
                text-[#A77A56] dark:text-[#C68E58]
                hover:text-[#754B30] dark:hover:text-[#E5B98F]
                transition-colors
              "
            >
              NEO CAFE
            </Link>

            <ChevronLeft className="w-3 h-3 text-[#C3A78D] dark:text-[#71513D]" />

            <Link
              href="/admin"
              className="
                text-[11px] font-medium
                text-[#A18B79] dark:text-[#A99585]
                hover:text-[#754B30] dark:hover:text-[#E5B98F]
                transition-colors
              "
            >
              پنل مدیریت
            </Link>

            <ChevronLeft className="w-3 h-3 text-[#C3A78D] dark:text-[#71513D]" />

            <span
              aria-current="page"
              className="text-[11px] font-bold text-[#754B30] dark:text-[#E8C3A2]"
            >
              محصولات
            </span>
          </nav>

          {/* Title and Description */}
          <div className="flex items-start gap-4">

            <div
              className="
                hidden sm:flex shrink-0
                w-12 h-12 items-center justify-center
                rounded-2xl
                bg-[#EBD7C2] dark:bg-[#493023]
                border border-[#DFC4A9] dark:border-[#5A3A29]
                text-[#96613C] dark:text-[#E0AD7D]
                shadow-sm
              "
            >
              <Package className="w-6 h-6" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#4A3022] dark:text-[#F0E3D8]">
                مدیریت محصولات
              </h1>

              <p className="mt-2 text-xs sm:text-sm leading-6 text-[#947D6A] dark:text-[#AD9A8B]">
                محصولات فروشگاه را مشاهده، اضافه و مدیریت کنید.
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
            rounded-2xl
            bg-[#A96F43] hover:bg-[#925B34]
            dark:bg-[#C68E58] dark:hover:bg-[#D49A65]
            text-white dark:text-[#21150F]
            text-sm font-bold
            shadow-[0_5px_16px_rgba(169,111,67,0.20)]
            dark:shadow-[0_5px_16px_rgba(0,0,0,0.20)]
            transition-all duration-200
            hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(169,111,67,0.24)]
            active:translate-y-0 active:scale-[0.98]
          "
        >
          <span
            className="
              flex items-center justify-center
              w-9 h-9 rounded-xl
              bg-white/15 dark:bg-black/10
              group-hover:bg-white/20 dark:group-hover:bg-black/15
              transition-colors
            "
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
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
    </section>
  );
}
