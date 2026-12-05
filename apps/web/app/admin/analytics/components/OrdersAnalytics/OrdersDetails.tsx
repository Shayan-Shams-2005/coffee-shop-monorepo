
import {
  CalendarDays,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
} from "lucide-react";

import {
  ORDER_STATUS_STYLES,
} from "../../data/ordersMockData";

import type {
  OrderPoint,
  OrderStatus,
} from "../../data/ordersMockData";

interface Props {
  points: OrderPoint[];
  status: OrderStatus;
}

const numberFormatter = new Intl.NumberFormat("fa-IR");

export default function OrdersDetails({
  points,
  status,
}: Props) {
  const style = ORDER_STATUS_STYLES[status];

  if (points.length === 0) {
    return null;
  }

  const sortedPoints = [...points].sort(
    (a, b) => b.counts[status] - a.counts[status]
  );

  const bestPoint = sortedPoints[0];
  const lowestPoint = sortedPoints[sortedPoints.length - 1];

  // اطمینان از وجود نقاط نمودار
  if (!bestPoint || !lowestPoint) {
    return null;
  }

  const total = points.reduce(
    (sum, point) => sum + point.counts[status],
    0
  );

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
      {/* Best Performance */}
      <div
        className="
          rounded-2xl border border-[#E8E1D9]
          bg-[#FFFCF8] p-4 shadow-sm
          dark:border-[#493326] dark:bg-[#24150F]
        "
      >
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              color: style.color,
              backgroundColor: style.background,
            }}
          >
            <TrendingUp size={18} />
          </div>

          <p className="text-xs font-bold text-[#8D7969] dark:text-[#B49A84]">
            بهترین عملکرد
          </p>
        </div>

        <p className="mt-4 text-xl font-black tabular-nums text-[#493326] dark:text-[#F1E2D1]">
          {numberFormatter.format(bestPoint.counts[status])}

          <span className="mr-1 text-xs font-medium text-[#9A8A7B]">
            سفارش
          </span>
        </p>

        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#A48C76] dark:text-[#A98D75]">
          <CalendarDays size={13} />
          {bestPoint.date}
        </div>
      </div>

      {/* Lowest Performance */}
      <div
        className="
          rounded-2xl border border-[#E8E1D9]
          bg-[#FFFCF8] p-4 shadow-sm
          dark:border-[#493326] dark:bg-[#24150F]
        "
      >
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <TrendingDown size={18} />
          </div>

          <p className="text-xs font-bold text-[#8D7969] dark:text-[#B49A84]">
            ضعیف‌ترین عملکرد
          </p>
        </div>

        <p className="mt-4 text-xl font-black tabular-nums text-[#493326] dark:text-[#F1E2D1]">
          {numberFormatter.format(lowestPoint.counts[status])}

          <span className="mr-1 text-xs font-medium text-[#9A8A7B]">
            سفارش
          </span>
        </p>

        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#A48C76] dark:text-[#A98D75]">
          <CalendarDays size={13} />
          {lowestPoint.date}
        </div>
      </div>

      {/* Total */}
      <div
        className="
          rounded-2xl border border-[#E8E1D9]
          bg-[#FFFCF8] p-4 shadow-sm
          dark:border-[#493326] dark:bg-[#24150F]
        "
      >
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              color: style.color,
              backgroundColor: style.background,
            }}
          >
            <ShoppingBag size={18} />
          </div>

          <p className="text-xs font-bold text-[#8D7969] dark:text-[#B49A84]">
            مجموع وضعیت انتخاب‌شده
          </p>
        </div>

        <p className="mt-4 text-xl font-black tabular-nums text-[#493326] dark:text-[#F1E2D1]">
          {numberFormatter.format(total)}

          <span className="mr-1 text-xs font-medium text-[#9A8A7B]">
            سفارش
          </span>
        </p>

        <div className="mt-2 text-[11px] text-[#A48C76] dark:text-[#A98D75]">
          در کل بازه زمانی انتخاب‌شده
        </div>
      </div>
    </div>
  );
}
