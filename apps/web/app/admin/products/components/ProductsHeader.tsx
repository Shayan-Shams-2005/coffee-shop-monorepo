
import Link from "next/link";
import { Plus, ChevronLeft } from "lucide-react";

export function ProductsHeader() {
  return (
    <div className="relative mb-8 overflow-hidden rounded-[24px] border border-[#EAD8C5] dark:border-[#38251D] bg-gradient-to-l from-[#F5E9DC] via-[#FCF9F5] to-[#FCF9F5] dark:from-[#291B15] dark:via-[#1F1713] dark:to-[#1A1412]">
      <div className="absolute -left-12 -top-20 w-64 h-64 rounded-full bg-[#D6A477]/10 dark:bg-[#C68E58]/[0.07] blur-3xl pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-5 sm:p-7">
        {/* Title Section */}
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] sm:text-[11px] font-black tracking-[2px] text-[#A77A56] dark:text-[#C68E58] uppercase">
              NEO CAFE
            </span>

            <span className="w-1 h-1 rounded-full bg-[#C68E58]" />

            <span className="text-[10px] font-semibold text-[#A18B79] dark:text-[#9D8777]">
              پنل مدیریت
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-[#4A3022] dark:text-[#F0E3D8]">
            مدیریت محصولات
          </h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="w-7 h-[2px] rounded-full bg-[#C68E58]" />
            <p className="text-xs sm:text-sm font-medium text-[#8C7A6B] dark:text-[#A99585] leading-6">
              افزودن، ویرایش و مدیریت محصولات فروشگاه
            </p>
          </div>
        </div>

        {/* Add Product Button */}
        <Link
          href="/admin/products/edit"
          className="
            group relative flex shrink-0 items-center justify-center gap-3
            w-full sm:w-auto
            bg-[#A96F43] hover:bg-[#925B34]
            dark:bg-[#C68E58] dark:hover:bg-[#D49A65]
            text-white dark:text-[#21150F]
            px-5 py-3.5 rounded-2xl
            text-sm font-bold
            shadow-[0_5px_16px_rgba(169,111,67,0.22)]
            dark:shadow-[0_5px_18px_rgba(0,0,0,0.2)]
            transition-colors duration-200
            active:scale-[0.98]
          "
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-white/15 dark:bg-black/10">
            <Plus className="w-4 h-4" strokeWidth={2.5} />
          </span>

          <span>افزودن محصول جدید</span>

          <ChevronLeft className="w-4 h-4 opacity-60 group-hover:-translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    </div>
  );
}
