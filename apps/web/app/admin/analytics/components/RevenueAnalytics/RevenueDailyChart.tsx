
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Crown,
} from "lucide-react";

import type { RevenuePeriod } from "../../data/revenueMockData";

import {
  getRevenueDailyData,
} from "../../data/revenueHeatmapMockData";

interface Props {
  period: RevenuePeriod;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(Math.round(value));

const formatCurrency = (value: number) =>
  `${formatNumber(value)} تومان`;

export default function RevenueDailyChart({ period }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isAnimated, setIsAnimated] = useState(false);

  const dailyData = useMemo(
    () => getRevenueDailyData(period),
    [period]
  );

  const maxRevenue = useMemo(
    () =>
      Math.max(
        ...dailyData.map((item) => item.revenue),
        0
      ),
    [dailyData]
  );

  const peakIndex = useMemo(() => {
    if (dailyData.length === 0) return -1;

    return dailyData.reduce(
      (highestIndex, item, index) => {
        const highestRevenue =
          dailyData[highestIndex]?.revenue ?? 0;

        return item.revenue > highestRevenue
          ? index
          : highestIndex;
      },
      0
    );
  }, [dailyData]);

  // انیمیشن اولیه و هنگام تغییر بازه زمانی
  useEffect(() => {
    setIsAnimated(false);

    const frame = window.requestAnimationFrame(() => {
      setIsAnimated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [period]);

  return (
    <section
      className="
        rounded-2xl border border-[#E8D8C3]
        bg-[#FFF9F2]
        shadow-[0_4px_18px_rgba(101,65,35,0.035)]
        dark:border-[#493023]
        dark:bg-[#21150F]
      "
    >
      {/* Header */}
      <div
        className="
          flex items-center gap-2.5
          border-b border-[#E8D8C3]
          px-3.5 py-3.5
          dark:border-[#493023]
          sm:px-4
        "
      >
        <div
          className="
            flex h-9 w-9 shrink-0 items-center justify-center
            rounded-xl bg-[#F0DFC8]
            text-[#A87954]
            dark:bg-[#38271D] dark:text-[#D0A77F]
          "
        >
          <BarChart3 size={18} />
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-[12px] font-extrabold text-[#513722] dark:text-[#F1E5D8]">
            درآمد روزهای هفته
          </h3>

          <p className="mt-1 truncate text-[9px] text-[#92765D] dark:text-[#B99C82]">
            مقایسه مجموع درآمد هر روز
          </p>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        {/* Chart */}
        <div className="relative mt-2">
          <div className="relative h-[220px] w-full">
            {/* Horizontal Grid Lines */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3].map((line) => (
                <div
                  key={line}
                  className="
                    w-full border-t border-dashed
                    border-[#E8D8C3]
                    dark:border-[#493023]
                  "
                />
              ))}
            </div>

            {/* Bars */}
            <div className="relative z-10 grid h-full grid-cols-7 gap-1.5 sm:gap-2">
              {dailyData.map((item, index) => {
                const isPeak = index === peakIndex;
                const isActive = activeIndex === index;

                const barHeight =
                  maxRevenue > 0
                    ? (item.revenue / maxRevenue) * 78
                    : 0;

                return (
                  <div
                    key={item.dayIndex}
                    className={`
                      relative min-w-0
                      ${isActive ? "z-30" : "z-10"}
                    `}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {/* Tooltip */}
                    <div
                      className={`
                        pointer-events-none absolute left-1/2 z-50
                        -translate-x-1/2
                        whitespace-nowrap rounded-xl border
                        border-[#E8D8C3] bg-white
                        px-2.5 py-2
                        shadow-[0_5px_18px_rgba(101,65,35,0.14)]
                        dark:border-[#493023]
                        dark:bg-[#302016]
                        dark:shadow-[0_5px_18px_rgba(0,0,0,0.3)]
                        transition-all duration-150
                        ${
                          isActive
                            ? "visible opacity-100"
                            : "invisible translate-y-1 opacity-0"
                        }
                      `}
                      style={{
                        bottom: `calc(${barHeight}% + 8px)`,
                      }}
                    >
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-[9px] font-bold text-[#92765D] dark:text-[#B99C82]">
                          {item.day}
                        </span>

                        {isPeak && (
                          <Crown
                            size={11}
                            className="text-[#FFB900]"
                            strokeWidth={2.5}
                          />
                        )}
                      </div>

                      <div
                        dir="rtl"
                        className={`
                          mt-1 text-[10px] font-black tabular-nums
                          ${
                            isPeak
                              ? "text-[#D99A00]"
                              : "text-[#513722] dark:text-[#F1E5D8]"
                          }
                        `}
                      >
                        {formatCurrency(item.revenue)}
                      </div>
                    </div>

                    {/* Bar Button */}
                    <button
                      type="button"
                      aria-label={`${item.day}، درآمد ${formatCurrency(item.revenue)}`}
                      onFocus={() => setActiveIndex(index)}
                      onBlur={() => setActiveIndex(null)}
                      className="
                        group absolute inset-0
                        flex h-full w-full items-end justify-center
                        rounded-lg outline-none
                        focus-visible:ring-2
                        focus-visible:ring-[#D6A75F]
                      "
                    >
                      {/* Bar Track */}
                      <span
                        className="
                          relative block h-full w-[62%] max-w-8
                          overflow-hidden rounded-t-lg
                          bg-[#F0E9DE]
                          dark:bg-[#302219]
                        "
                      >
                        {/* Animated Bar */}
                        <span
                          className={`
                            absolute bottom-0 left-0 right-0
                            rounded-t-lg
                            transition-transform
                            duration-[850ms]
                            ease-[cubic-bezier(0.22,1,0.36,1)]
                            ${
                              isPeak
                                ? "bg-gradient-to-t from-[#C78D00] to-[#FFD15A]"
                                : "bg-gradient-to-t from-[#238B45] to-[#65C77A]"
                            }
                          `}
                          style={{
                            height: `${barHeight}%`,
                            transform: isAnimated
                              ? "scaleY(1)"
                              : "scaleY(0)",
                            transformOrigin: "bottom",
                            transitionDelay: `${index * 65}ms`,
                          }}
                        />

                        {/* Top Highlight */}
                        <span
                          className={`
                            absolute left-0 right-0 top-0 h-1
                            rounded-full opacity-80
                            ${
                              isPeak
                                ? "bg-[#FFE6A3]"
                                : "bg-[#B5E5B9]"
                            }
                          `}
                          style={{
                            bottom: `${100 - barHeight}%`,
                            top: "auto",
                            opacity: isAnimated ? 0.85 : 0,
                            transition: "opacity 500ms ease",
                          }}
                        />
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Day Labels */}
          <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2">
            {dailyData.map((item, index) => (
              <div
                key={`label-${item.dayIndex}`}
                className={`
                  min-w-0 truncate text-center
                  text-[8px] font-bold
                  sm:text-[9px]
                  ${
                    index === peakIndex
                      ? "text-[#B98512] dark:text-[#E5B94F]"
                      : "text-[#76563F] dark:text-[#C7AA8F]"
                  }
                `}
              >
                {item.day}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            mt-3 flex items-center justify-between gap-2
            border-t border-[#E8D8C3]
            pt-3 dark:border-[#493023]
          "
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-gradient-to-br from-[#238B45] to-[#65C77A]" />

            <span className="text-[8px] text-[#92765D] dark:text-[#B99C82]">
              درآمد روزانه
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Crown
              size={11}
              className="text-[#D99A00]"
            />

            <span className="text-[8px] font-bold text-[#92765D] dark:text-[#B99C82]">
              بیشترین درآمد
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
