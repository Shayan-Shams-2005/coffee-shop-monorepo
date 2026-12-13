
import {
  Activity,
  CalendarDays,
  Crown,
  Package,
  TrendingDown,
  TrendingUp,
  Minus,
} from "lucide-react";

import {
  PRODUCT_STATUS_STYLES,
} from "../../data/productsMockData";

import type {
  ProductPoint,
  ProductStatus,
} from "../../data/productsMockData";

interface Props {
  point: ProductPoint;
  index: number;
  totalPoints: number;
  peakIndex: number;
  average: number;
  status: ProductStatus;
}

const numberFormatter = new Intl.NumberFormat("fa-IR");

export default function ProductsDetails({
  point,
  index,
  totalPoints,
  peakIndex,
  average,
  status,
}: Props) {
  const style = PRODUCT_STATUS_STYLES[status];

  const isPeak = index === peakIndex;
  const productCount = point.counts[status];

  const performance = isPeak
    ? {
        label: "رکورد بیشترین تعداد",
        icon: Crown,
        color: "text-amber-700 dark:text-amber-400",
      }
    : productCount > average
      ? {
          label: "بالاتر از میانگین",
          icon: TrendingUp,
          color: "text-emerald-700 dark:text-emerald-400",
        }
      : productCount < average
        ? {
            label: "پایین‌تر از میانگین",
            icon: TrendingDown,
            color: "text-rose-700 dark:text-rose-400",
          }
        : {
            label: "برابر با میانگین",
            icon: Minus,
            color: "text-blue-700 dark:text-blue-400",
          };

  const PerformanceIcon = performance.icon;

  const cardClass =
    "rounded-xl border border-[#E8D8C3] bg-white p-4 shadow-[0_3px_12px_rgba(101,65,35,0.035)] dark:border-[#493023] dark:bg-[#24150E]";

  return (
    <div className="border-t border-[#E8D8C3] bg-[#FFF9F2] p-4 dark:border-[#493023] dark:bg-[#21150F] sm:p-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Products Count */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 text-[11px] text-[#92765D] dark:text-[#B99C82]">
            <Package
              size={15}
              style={{ color: style.color }}
            />
            تعداد محصولات این نقطه
          </div>

          <p
            className="mt-3 break-words text-lg font-black"
            style={{ color: style.color }}
          >
            {numberFormatter.format(productCount)}

            <span className="mr-1 text-xs font-medium text-[#92765D] dark:text-[#B99C82]">
              محصول
            </span>
          </p>
        </div>

        {/* Date */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 text-[11px] text-[#92765D] dark:text-[#B99C82]">
            <CalendarDays
              size={15}
              className="text-[#A87954] dark:text-[#D0A77F]"
            />
            تاریخ ثبت
          </div>

          <p className="mt-3 text-base font-extrabold text-[#513722] dark:text-[#F1E5D8]">
            {point.date}
          </p>
        </div>

        {/* Performance */}
        <div className={cardClass}>
          <div className="flex items-center gap-2 text-[11px] text-[#92765D] dark:text-[#B99C82]">
            <Activity
              size={15}
              className="text-[#A87954] dark:text-[#D0A77F]"
            />
            وضعیت عملکرد
          </div>

          <div
            className={`mt-3 flex items-center gap-1.5 text-sm font-bold ${performance.color}`}
          >
            <PerformanceIcon size={16} />
            {performance.label}
          </div>
        </div>
      </div>

      {/* Chart Position */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-[11px] text-[#92765D] dark:text-[#B99C82]">
          موقعیت در نمودار
        </span>

        <span className="text-[11px] font-bold text-[#76563F] dark:text-[#D0B69D]">
          نقطه{" "}
          {numberFormatter.format(index + 1)}
          {" "}از{" "}
          {numberFormatter.format(totalPoints)}
        </span>
      </div>
    </div>
  );
}
