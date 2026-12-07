
import {
  Activity,
  CalendarDays,
  Check,
  Crown,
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
  point: OrderPoint;
  index: number;
  totalPoints: number;
  peakIndex: number;
  status: OrderStatus;
}

const numberFormatter = new Intl.NumberFormat("fa-IR");

export default function OrdersDetails({
  point,
  index,
  totalPoints,
  peakIndex,
  status,
}: Props) {
  const style = ORDER_STATUS_STYLES[status];

  const isPeak = index === peakIndex;

  const progress =
    totalPoints > 1
      ? (index / (totalPoints - 1)) * 100
      : 100;

  const orderCount = point.counts[status];

  return (
    <div className="border-t border-[#EDF0EC] bg-[#F8FAF8] p-4 dark:border-[#38271E] dark:bg-[#1B1511] sm:p-6">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: style.color }}
            />

            <h4 className="text-sm font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              جزئیات نقطه انتخاب‌شده
            </h4>
          </div>

          <p className="mt-1 text-[11px] text-[#929A94] dark:text-[#A99788]">
            اطلاعات مربوط به {point.date}
          </p>
        </div>

        <span
          className="rounded-lg border px-3 py-1.5 text-[10px] font-bold"
          style={{
            color: style.color,
            backgroundColor: style.background,
            borderColor: `${style.color}30`,
          }}
        >
          {point.label}
        </span>
      </div>

      {/* Detail Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Orders Count */}
        <div className="rounded-xl border border-[#E9EEE9] bg-white p-4 dark:border-[#3B2A20] dark:bg-[#241C16]">
          <div className="flex items-center gap-2 text-[11px] text-[#929A94]">
            <ShoppingBag
              size={15}
              style={{ color: style.color }}
            />
            تعداد سفارشات این نقطه
          </div>

          <p
            className="mt-3 break-words text-lg font-black"
            style={{ color: style.color }}
          >
            {numberFormatter.format(orderCount)}

            <span className="mr-1 text-xs font-medium text-[#929A94] dark:text-[#A99788]">
              سفارش
            </span>
          </p>
        </div>

        {/* Date */}
        <div className="rounded-xl border border-[#E9EEE9] bg-white p-4 dark:border-[#3B2A20] dark:bg-[#241C16]">
          <div className="flex items-center gap-2 text-[11px] text-[#929A94]">
            <CalendarDays size={15} className="text-blue-500" />
            تاریخ ثبت
          </div>

          <p className="mt-3 text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
            {point.date}
          </p>
        </div>

        {/* Performance */}
        <div className="rounded-xl border border-[#E9EEE9] bg-white p-4 dark:border-[#3B2A20] dark:bg-[#241C16]">
          <div className="flex items-center gap-2 text-[11px] text-[#929A94]">
            {isPeak ? (
              <Crown size={15} className="text-amber-500" />
            ) : (
              <Activity size={15} className="text-purple-500" />
            )}

            وضعیت عملکرد
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            {isPeak ? (
              <span className="flex items-center gap-1.5 text-sm font-bold text-amber-600 dark:text-amber-400">
                <Crown size={15} />
                رکورد بیشترین سفارش
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm font-bold text-[#5D6961] dark:text-[#E8D8C8]">
                <Check
                  size={15}
                  style={{ color: style.color }}
                />
                نقطه انتخاب‌شده
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Position Progress */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-[11px] text-[#929A94] dark:text-[#A99788]">
          موقعیت در نمودار
        </span>

        <span className="text-[11px] font-bold text-[#647168] dark:text-[#CBB9A8]">
          نقطه {numberFormatter.format(index + 1)} از{" "}
          {numberFormatter.format(totalPoints)}
        </span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E7ECE7] dark:bg-[#403126]">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${progress}%`,
            background: `linear-gradient(to left, ${style.color}, ${style.lightColor})`,
          }}
        />
      </div>
    </div>
  );
}
