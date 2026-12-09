
"use client";

import { useMemo, useState } from "react";
import { ChartPie } from "lucide-react";

import {
  ORDER_STATUSES,
  ORDER_STATUS_STYLES,
} from "../../data/ordersMockData";

import type {
  OrderPoint,
  OrderStatus,
} from "../../data/ordersMockData";

interface Props {
  points: OrderPoint[];
}

const numberFormatter = new Intl.NumberFormat("fa-IR");

const RADIUS = 68;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function OrdersStatusChart({ points }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const statusData = useMemo(() => {
    return ORDER_STATUSES.map((status) => {
      const total = points.reduce(
        (sum, point) => sum + point.counts[status.id],
        0
      );

      return {
        id: status.id,
        label: status.label,
        total,
        style: ORDER_STATUS_STYLES[status.id],
      };
    });
  }, [points]);

  const grandTotal = statusData.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const segments = useMemo(() => {
    let accumulatedLength = 0;

    return statusData.map((item) => {
      const percentage =
        grandTotal > 0
          ? (item.total / grandTotal) * 100
          : 0;

      const segmentLength =
        (percentage / 100) * CIRCUMFERENCE;

      const segment = {
        ...item,
        percentage,
        segmentLength,
        offset: accumulatedLength,
      };

      accumulatedLength += segmentLength;

      return segment;
    });
  }, [statusData, grandTotal]);

  const activeStatus =
    activeIndex !== null ? segments[activeIndex] : null;

  const handleStatusHover = (index: number | null) => {
    setActiveIndex(index);
  };

  return (
  <section className="
  flex min-w-0 flex-col overflow-hidden
  rounded-[24px] border border-[#DCE8F0]
  bg-[#FFF9F2] shadow-[0_8px_35px_rgba(35,65,90,0.045)]
  dark:border-[#3B2A20] dark:bg-[#21150F]
">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E8EFF4] px-5 py-5 dark:border-[#38271E] sm:px-6">
        <div>
          <h3 className="text-base font-extrabold text-[#344653] dark:text-[#F1E5D8]">
            ترکیب وضعیت سفارشات
          </h3>

          <p className="mt-1.5 text-[11px] text-[#929DA5] dark:text-[#A99788]">
            سهم هر وضعیت از مجموع سفارشات
          </p>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF3F9] text-[#4386AC] dark:bg-[#263A48] dark:text-[#8FC7E8]">
          <ChartPie size={18} />
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-5">
        {grandTotal > 0 ? (
          <>
            <div className="relative mx-auto w-full max-w-[230px]">
              <svg
                viewBox="0 0 180 180"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="نمودار ترکیب وضعیت سفارشات"
              >
                <circle
                  cx="90"
                  cy="90"
                  r={RADIUS}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="23"
                  className="text-[#EDF1F4] dark:text-[#382B22]"
                />

                <g transform="rotate(-90 90 90)">
                  {segments.map((segment, index) => {
                    if (segment.segmentLength <= 0) return null;

                    const isActive = activeIndex === index;

                    return (
                      <circle
                        key={segment.id}
                        cx="90"
                        cy="90"
                        r={RADIUS}
                        fill="none"
                        stroke={segment.style.color}
                        strokeWidth={isActive ? 28 : 23}
                        strokeDasharray={`${segment.segmentLength} ${CIRCUMFERENCE - segment.segmentLength}`}
                        strokeDashoffset={-segment.offset}
                        strokeLinecap="butt"
                        className="cursor-pointer transition-all duration-300 ease-out"
                        style={{
                          opacity:
                            activeIndex === null || isActive
                              ? 1
                              : 0.4,
                        }}
                        onMouseEnter={() => handleStatusHover(index)}
                        onMouseLeave={() => handleStatusHover(null)}
                      />
                    );
                  })}
                </g>
              </svg>

              {/* Center Information */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                {activeStatus ? (
                  <>
                    <span className="max-w-full truncate text-[11px] font-medium text-[#929DA5] dark:text-[#A99788]">
                      {activeStatus.label}
                    </span>

                    <span
                      className="mt-1 text-2xl font-black tabular-nums"
                      style={{ color: activeStatus.style.color }}
                    >
                      {numberFormatter.format(activeStatus.percentage)}٪
                    </span>

                    <span className="mt-1 text-[10px] text-[#929DA5] dark:text-[#A99788]">
                      {numberFormatter.format(activeStatus.total)} سفارش
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[11px] font-medium text-[#929DA5] dark:text-[#A99788]">
                      مجموع سفارشات
                    </span>

                    <span className="mt-1 text-2xl font-black tracking-tight text-[#344653] dark:text-[#F1E5D8]">
                      {numberFormatter.format(grandTotal)}
                    </span>

                    <span className="mt-1 text-[10px] text-[#A1A8AD] dark:text-[#A99788]">
                      سفارش
                    </span>
                  </>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF3F7] text-[#8BA9BC] dark:bg-[#30251D] dark:text-[#A99788]">
              <ChartPie size={25} />
            </div>

            <p className="mt-4 text-sm font-bold text-[#64717A] dark:text-[#D4C2B2]">
              داده‌ای برای نمایش وجود ندارد
            </p>

            <p className="mt-1 text-[11px] text-[#929DA5] dark:text-[#A99788]">
              در این بازه سفارشی ثبت نشده است.
            </p>
          </div>
        )}
      </div>

      {/* Legend */}
      {grandTotal > 0 && (
        <div className="shrink-0 border-t border-[#E8EFF4] px-4 pt-2 pb-2 dark:border-[#38271E] sm:px-5">
          {segments.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => handleStatusHover(index)}
                onMouseLeave={() => handleStatusHover(null)}
                onFocus={() => handleStatusHover(index)}
                onBlur={() => handleStatusHover(null)}
                className={`
                  flex w-full cursor-pointer items-center
                  justify-between gap-3 rounded-lg
                  px-2 py-2.5 text-right
                  transition-all duration-200
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#6B9DBD]/40
                  ${
                    isActive
                      ? "bg-[#EAF3F9] dark:bg-[#263A48]"
                      : "hover:bg-[#F3F7FA] dark:hover:bg-[#30251D]"
                  }
                `}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200"
                    style={{
                      backgroundColor: item.style.color,
                      boxShadow: `0 0 7px ${item.style.color}45`,
                      transform: isActive ? "scale(1.25)" : "scale(1)",
                    }}
                  />

                  <span
                    className={`
                      truncate text-[11px] font-semibold transition-colors
                      ${
                        isActive
                          ? "text-[#397DA5] dark:text-[#8FC7E8]"
                          : "text-[#64717A] dark:text-[#D4C2B2]"
                      }
                    `}
                  >
                    {item.label}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[10px] font-medium tabular-nums text-[#929DA5] dark:text-[#A99788]">
                    {numberFormatter.format(item.percentage)}٪
                  </span>

                  <span
                    className={`
                      w-12 text-left text-[11px] font-extrabold
                      tabular-nums transition-colors
                      ${
                        isActive
                          ? "text-[#397DA5] dark:text-[#8FC7E8]"
                          : "text-[#344653] dark:text-[#F1E5D8]"
                      }
                    `}
                  >
                    {numberFormatter.format(item.total)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-[#E8EFF4] px-5 py-3.5 dark:border-[#38271E] sm:px-6">
        <p className="text-center text-[10px] text-[#929DA5] dark:text-[#A99788]">
          درصدها بر اساس مجموع سفارشات در بازه انتخاب‌شده محاسبه می‌شوند.
        </p>
      </div>
    </section>
  );
}
