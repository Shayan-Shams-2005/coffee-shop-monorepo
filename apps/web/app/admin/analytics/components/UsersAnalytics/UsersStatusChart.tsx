
"use client";

import { useMemo, useState } from "react";
import {
  ChartPie,
  UserRoundPlus,
  Activity,
} from "lucide-react";

import type {
  UserPoint,
  UserMetric,
} from "../../data/usersMockData";

interface Props {
  points: UserPoint[];
}

const numberFormatter = new Intl.NumberFormat("fa-IR");

const RADIUS = 68;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const METRICS = [
  {
    id: "registered",
    label: "ثبت‌نام‌شده",
    color: "#8B72CE",
    lightColor: "#B09AE8",
    icon: UserRoundPlus,
  },
  {
    id: "online",
    label: "آنلاین",
    color: "#10B981",
    lightColor: "#34D399",
    icon: Activity,
  },
] as const;

export default function UsersStatusChart({ points }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const metricData = useMemo(() => {
    return METRICS.map((metric) => {
      const total = points.reduce(
        (sum, point) => sum + point[metric.id],
        0
      );

      return {
        ...metric,
        total,
      };
    });
  }, [points]);

  const grandTotal = metricData.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const segments = useMemo(() => {
    let accumulatedLength = 0;

    return metricData.map((item) => {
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
  }, [metricData, grandTotal]);

  const activeMetric =
    activeIndex !== null ? segments[activeIndex] : null;

  const handleMetricHover = (index: number | null) => {
    setActiveIndex(index);
  };

  return (
    <section
      className="
        flex h-full min-w-0 flex-col overflow-hidden
        rounded-[24px] border border-[#E8E1D9]
        bg-[#FBF9FE]
        shadow-[0_8px_35px_rgba(35,65,90,0.045)]
        dark:border-[#3B2A20]
        dark:bg-[#21150F]
      "
    >
      {/* Header */}
      <div
        className="
          flex shrink-0 items-center justify-between gap-3
          border-b border-[#E8E1D9]
          px-5 py-5
          dark:border-[#38271E]
          sm:px-6
        "
      >
        <div className="min-w-0">
          <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
            ترکیب شاخص‌های کاربران
          </h3>

          <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
            سهم هر شاخص از مجموع مقادیر ثبت‌شده در بازه انتخابی
          </p>
        </div>

        <div
          className="
            flex h-9 w-9 shrink-0 items-center justify-center
            rounded-xl bg-[#F1ECFA]
            text-[#8B72CE]
            dark:bg-[#382B4C]
            dark:text-[#B09AE8]
          "
        >
          <ChartPie size={18} />
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-5">
        {grandTotal > 0 ? (
          <div className="relative mx-auto w-full max-w-[230px]">
            <svg
              viewBox="0 0 180 180"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="نمودار ترکیب شاخص‌های کاربران"
            >
              <circle
                cx="90"
                cy="90"
                r={RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="23"
                className="text-[#EEEAF4] dark:text-[#382B22]"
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
                      stroke={segment.color}
                      strokeWidth={isActive ? 28 : 23}
                      strokeDasharray={`${segment.segmentLength} ${CIRCUMFERENCE - segment.segmentLength}`}
                      strokeDashoffset={-segment.offset}
                      strokeLinecap="butt"
                      className="
                        cursor-pointer
                        transition-all duration-300 ease-out
                      "
                      style={{
                        opacity:
                          activeIndex === null || isActive
                            ? 1
                            : 0.4,
                      }}
                      onMouseEnter={() => handleMetricHover(index)}
                      onMouseLeave={() => handleMetricHover(null)}
                    />
                  );
                })}
              </g>
            </svg>

            {/* Center Information */}
            <div
              className="
                pointer-events-none absolute inset-0
                flex flex-col items-center justify-center
                px-5 text-center
              "
            >
              {activeMetric ? (
                <>
                  <span className="max-w-full truncate text-[11px] font-medium text-[#929A94] dark:text-[#A99788]">
                    {activeMetric.label}
                  </span>

                  <span
                    className="mt-1 text-2xl font-black tabular-nums"
                    style={{ color: activeMetric.color }}
                  >
                    {numberFormatter.format(activeMetric.percentage)}٪
                  </span>

                  <span className="mt-1 text-[10px] text-[#929A94] dark:text-[#A99788]">
                    {numberFormatter.format(activeMetric.total)}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[11px] font-medium text-[#929A94] dark:text-[#A99788]">
                    مجموع شاخص‌ها
                  </span>

                  <span className="mt-1 text-2xl font-black tracking-tight text-[#344239] dark:text-[#F1E5D8]">
                    {numberFormatter.format(grandTotal)}
                  </span>

                  <span className="mt-1 text-[10px] text-[#A39A91] dark:text-[#A99788]">
                    مقدار ثبت‌شده
                  </span>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
            <div
              className="
                flex h-14 w-14 items-center justify-center
                rounded-2xl bg-[#F1ECFA]
                text-[#A18BCF]
                dark:bg-[#30251D]
                dark:text-[#A99788]
              "
            >
              <ChartPie size={25} />
            </div>

            <p className="mt-4 text-sm font-bold text-[#64716A] dark:text-[#D4C2B2]">
              داده‌ای برای نمایش وجود ندارد
            </p>

            <p className="mt-1 text-[11px] text-[#929A94] dark:text-[#A99788]">
              در این بازه داده‌ای ثبت نشده است.
            </p>
          </div>
        )}
      </div>

      {/* Legend */}
      {grandTotal > 0 && (
        <div
          className="
            shrink-0 border-t border-[#E8E1D9]
            px-4 pb-2 pt-2
            dark:border-[#38271E]
            sm:px-5
          "
        >
          {segments.map((item, index) => {
            const isActive = activeIndex === index;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => handleMetricHover(index)}
                onMouseLeave={() => handleMetricHover(null)}
                onFocus={() => handleMetricHover(index)}
                onBlur={() => handleMetricHover(null)}
                className={`
                  flex w-full cursor-pointer items-center
                  justify-between gap-3 rounded-lg
                  px-2 py-2.5 text-right
                  transition-all duration-200
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#8B72CE]/40
                  ${
                    isActive
                      ? "bg-[#F1ECFA] dark:bg-[#382B4C]"
                      : "hover:bg-[#F4F1F8] dark:hover:bg-[#30251D]"
                  }
                `}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="
                      h-2.5 w-2.5 shrink-0 rounded-full
                      transition-transform duration-200
                    "
                    style={{
                      backgroundColor: item.color,
                      boxShadow: `0 0 7px ${item.color}45`,
                      transform: isActive ? "scale(1.25)" : "scale(1)",
                    }}
                  />

                  <Icon
                    size={13}
                    style={{ color: item.color }}
                    className="shrink-0"
                  />

                  <span
                    className={`
                      truncate text-[11px] font-semibold
                      transition-colors
                      ${
                        isActive
                          ? "text-[#7256B0] dark:text-[#B09AE8]"
                          : "text-[#64716A] dark:text-[#D4C2B2]"
                      }
                    `}
                  >
                    {item.label}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[10px] font-medium tabular-nums text-[#929A94] dark:text-[#A99788]">
                    {numberFormatter.format(item.percentage)}٪
                  </span>

                  <span
                    className={`
                      w-12 text-left text-[11px] font-extrabold
                      tabular-nums transition-colors
                      ${
                        isActive
                          ? "text-[#7256B0] dark:text-[#B09AE8]"
                          : "text-[#344239] dark:text-[#F1E5D8]"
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
      <div
        className="
          border-t border-[#E8E1D9]
          px-5 py-3.5
          dark:border-[#38271E]
          sm:px-6
        "
      >
        <p className="text-center text-[10px] leading-5 text-[#929A94] dark:text-[#A99788]">
          درصدها بر اساس مجموع مقادیر دو شاخص در بازه انتخابی محاسبه می‌شوند.
        </p>
      </div>
    </section>
  );
}
