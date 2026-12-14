
import Link from "next/link";
import { ChevronLeft, RotateCcw } from "lucide-react";

export function ReturnsHeader() {
  return (
    <div className="mb-8 space-y-5">
      <div className="flex items-center gap-2 text-xs font-bold text-[#A18B78] dark:text-[#A99585]">
        <Link
          href="/"
          className="hover:text-[#A96F43] dark:hover:text-[#D9A477] transition-colors"
        >
          NEO CAFE
        </Link>

        <ChevronLeft className="w-3.5 h-3.5" />

        <Link
          href="/admin"
          className="hover:text-[#A96F43] dark:hover:text-[#D9A477] transition-colors"
        >
          پنل مدیریت
        </Link>

        <ChevronLeft className="w-3.5 h-3.5" />

        <span className="text-[#725C4B] dark:text-[#E5BFA2]">
          مدیریت درخواست‌های مرجوعی
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116] text-[#B77A45] dark:text-[#D9A477]">
          <RotateCcw className="w-6 h-6" />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#4A3022] dark:text-[#EAE0D5]">
            مدیریت درخواست‌های مرجوعی
          </h1>

          <p className="mt-2 text-xs sm:text-sm font-medium text-[#9A8878] dark:text-[#A99585]">
            بررسی، پیگیری و مدیریت درخواست‌های بازگشت کالا
          </p>
        </div>
      </div>
    </div>
  );
}
