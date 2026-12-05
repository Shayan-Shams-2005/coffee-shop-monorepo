
import { ChartNoAxesCombined } from "lucide-react";

export default function AnalyticsHeader() {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-1 items-center justify-center rounded-full bg-[#C18A5C] dark:bg-[#D39A68]" />

        <div>
          <div className="flex items-center gap-2">
            <ChartNoAxesCombined
              size={22}
              className="text-[#B77B4B] dark:text-[#D39A68]"
            />

            <h1 className="text-2xl font-extrabold tracking-tight text-[#292D33] dark:text-[#F1E8DF] sm:text-[28px]">
              آمار و تحلیل سایت
            </h1>
          </div>

          <p className="mt-2 text-sm text-[#85817D] dark:text-[#AA9A8D]">
            بررسی و تحلیل عملکرد فروشگاه نئو کافه
          </p>
        </div>
      </div>
    </div>
  );
}
