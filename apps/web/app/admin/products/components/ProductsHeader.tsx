
import Link from "next/link";
import { Plus, Package, ChevronLeft } from "lucide-react";

export function ProductsHeader() {
  return (
    <section
      dir="rtl"
      className="
        relative mb-6 overflow-hidden
        rounded-[20px]
        border border-[#E9D7C4] dark:border-[#3B2921]
        bg-gradient-to-l from-[#F4E6D7] via-[#FCF9F5] to-[#FCF9F5]
        dark:from-[#2A1C16] dark:via-[#211713] dark:to-[#1A1412]
        shadow-[0_3px_14px_rgba(91,58,35,0.04)]
        dark:shadow-[0_3px_14px_rgba(0,0,0,0.12)]
      "
    >
      {/* Background Decoration */}
      <div className="
        absolute -left-16 -top-24
        w-64 h-64 rounded-full
        bg-[#D6A477]/10 dark:bg-[#C68E58]/[0.07]
        blur-3xl pointer-events-none
      " />

      <div className="
        relative flex flex-col sm:flex-row
        sm:items-center justify-between
        gap-4
        px-5 py-5 sm:px-7 sm:py-5
      ">
        {/* Page Information */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="
            hidden sm:flex shrink-0
            w-11 h-11 items-center justify-center
            rounded-xl
            bg-[#EBD7C2] dark:bg-[#493023]
            border border-[#DFC4A9] dark:border-[#5A3A29]
            text-[#96613C] dark:text-[#E0AD7D]
          ">
            <Package className="w-5 h-5" strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h1 className="
              text-lg sm:text-xl
              font-black tracking-tight
              text-[#4A3022] dark:text-[#F0E3D8]
            ">
              مدیریت محصولات
            </h1>

            <p className="
              mt-1
              text-[11px] sm:text-xs
              leading-5
              text-[#947D6A] dark:text-[#AD9A8B]
            ">
              محصولات فروشگاه را مشاهده، اضافه و مدیریت کنید.
            </p>
          </div>
        </div>

        {/* Add Product Button */}
        <Link
          href="/admin/products/edit"
          className="
            group relative flex shrink-0
            items-center justify-center gap-2.5
            w-full sm:w-auto
            px-4 py-2.5
            rounded-xl
            bg-[#A96F43] hover:bg-[#925B34]
            dark:bg-[#C68E58] dark:hover:bg-[#D49A65]
            text-white dark:text-[#21150F]
            text-xs sm:text-sm font-bold
            shadow-[0_4px_12px_rgba(169,111,67,0.18)]
            dark:shadow-[0_4px_12px_rgba(0,0,0,0.18)]
            transition-all duration-200
            hover:-translate-y-0.5
            active:translate-y-0 active:scale-[0.98]
          "
        >
          <span className="
            flex items-center justify-center
            w-8 h-8 rounded-lg
            bg-white/15 dark:bg-black/10
            group-hover:bg-white/20 dark:group-hover:bg-black/15
            transition-colors
          ">
            <Plus className="w-4 h-4" strokeWidth={2.5} />
          </span>

          <span>افزودن محصول جدید</span>

          <ChevronLeft className="
            w-4 h-4 opacity-60
            group-hover:-translate-x-1
            transition-transform duration-200
          " />
        </Link>
      </div>
    </section>
  );
}
