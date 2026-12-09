
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  TrendingUp,
  Crown,
} from "lucide-react";

import {
  ORDER_STATUS_STYLES,
  type OrderStatus,
  type OrdersPeriod,
} from "../../data/ordersMockData";

import {
  getOrdersHeatmapData,
  type OrdersHeatmapCell,
  type OrdersTimeStatus,
} from "../../data/ordersHeatmapMockData";

interface Props {
  period: OrdersPeriod;
  status: OrdersTimeStatus;
}

const HOURS = Array.from({ length: 24 }, (_, index) => index);

const PEAK_COLOR = "#FFB900";

// رنگ‌ها مطابق OrdersChart پس از جابه‌جایی رنگ جاری و همه سفارشات
const ALL_COLOR = "#3B82F6";
const CURRENT_COLOR = "#3988B8";

const ALL_LIGHT_COLOR = "#60A5FA";
const CURRENT_LIGHT_COLOR = "#70B5D9";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(Math.round(value));

const formatHour = (hour: number) =>
  `${new Intl.NumberFormat("fa-IR", {
    minimumIntegerDigits: 2,
  }).format(hour)}:00`;

const getStatusColors = (status: OrdersTimeStatus) => {
  if (status === "all") {
    return {
      color: ALL_COLOR,
      lightColor: ALL_LIGHT_COLOR,
    };
  }

  if (status === "current") {
    return {
      color: CURRENT_COLOR,
      lightColor: CURRENT_LIGHT_COLOR,
    };
  }

  const style = ORDER_STATUS_STYLES[status as OrderStatus];

  return {
    color: style.color,
    lightColor: style.lightColor,
  };
};

export default function OrdersHeatmap({ period, status }: Props) {
  const [activeCell, setActiveCell] =
    useState<OrdersHeatmapCell | null>(null);

  const [isAnimated, setIsAnimated] = useState(false);

  const { color: statusColor } = getStatusColors(status);

  const heatmapData = useMemo(
    () => getOrdersHeatmapData(period, status),
    [period, status]
  );

  const maxOrders = useMemo(
    () => Math.max(...heatmapData.map((cell) => cell.orders), 0),
    [heatmapData]
  );

  const peakCell = useMemo(() => {
    if (heatmapData.length === 0 || maxOrders === 0) return null;

    return heatmapData.reduce((highest, cell) =>
      cell.orders > highest.orders ? cell : highest
    );
  }, [heatmapData, maxOrders]);

  useEffect(() => {
    setIsAnimated(false);
    setActiveCell(null);

    const frame = window.requestAnimationFrame(() => {
      setIsAnimated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [period, status]);

  const getIntensity = (orders: number) => {
    if (orders <= 0 || maxOrders <= 0) return 0;

    const ratio = orders / maxOrders;

    if (ratio >= 0.8) return 5;
    if (ratio >= 0.6) return 4;
    if (ratio >= 0.4) return 3;
    if (ratio >= 0.2) return 2;

    return 1;
  };

  const isPeakCell = (cell: OrdersHeatmapCell) =>
    peakCell?.dayIndex === cell.dayIndex &&
    peakCell?.hour === cell.hour;

  const getCellBackground = (cell: OrdersHeatmapCell) => {
    if (isPeakCell(cell)) return PEAK_COLOR;

    const intensity = getIntensity(cell.orders);

    if (intensity === 0) {
      return "color-mix(in srgb, #E8D8C3 35%, #FFF9F2)";
    }

    const percentage = [0, 18, 34, 50, 66, 82][intensity];

    return `color-mix(in srgb, ${statusColor} ${percentage}%, #FFF9F2)`;
  };

  return (
    <section
      className="
        overflow-hidden rounded-2xl
        border border-[#E8D8C3]
        bg-[#FFF9F2]
        shadow-[0_4px_18px_rgba(101,65,35,0.035)]
        dark:border-[#493023]
        dark:bg-[#21150F]
      "
    >
      {/* Header */}
      <div
        className="
          flex items-center justify-between gap-2
          border-b border-[#E8D8C3]
          px-3.5 py-3.5
          dark:border-[#493023]
          sm:px-4
        "
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: `color-mix(in srgb, ${statusColor} 14%, white)`,
              color: statusColor,
            }}
          >
            <CalendarClock size={18} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[12px] font-extrabold text-[#513722] dark:text-[#F1E5D8]">
              نقشه حرارتی سفارشات
            </h3>

            <p className="mt-1 truncate text-[9px] text-[#92765D] dark:text-[#B99C82]">
              تعداد سفارش‌ها در روزها و ساعات هفته
            </p>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        {/* Heatmap - LTR */}
        <div dir="ltr" className="w-full">
          <div
            className="relative isolate grid w-full min-w-0 gap-x-1 gap-y-1.5"
            style={{
              gridTemplateColumns: "46px repeat(24, minmax(0, 1fr))",
            }}
          >
            {/* Hour Labels */}
            <div />

            {HOURS.map((hour) => (
              <div
                key={`hour-${hour}`}
                className="flex h-4 min-w-0 items-center justify-center"
              >
                {hour % 3 === 0 && (
                  <span className="text-[8px] tabular-nums text-[#A18B76] dark:text-[#9D8774]">
                    {formatNumber(hour)}
                  </span>
                )}
              </div>
            ))}

            {/* Day Rows */}
            {Array.from({ length: 7 }, (_, dayIndex) => {
              const dayCells = heatmapData.filter(
                (cell) => cell.dayIndex === dayIndex
              );

              return (
                <div key={`day-${dayIndex}`} className="contents">
                  {/* Day Label */}
                  <div
                    dir="rtl"
                    className="
                      flex h-5 items-center justify-start
                      whitespace-nowrap text-[9px] font-bold
                      text-[#76563F] dark:text-[#C7AA8F]
                    "
                  >
                    {dayCells[0]?.day}
                  </div>

                  {/* Hour Cells */}
                  {dayCells.map((cell) => {
                    const isActive =
                      activeCell?.dayIndex === cell.dayIndex &&
                      activeCell?.hour === cell.hour;

                    const isPeak = isPeakCell(cell);
                    const showTooltipAbove = cell.dayIndex >= 4;
                    const isNearLeftEdge = cell.hour <= 5;
                    const isNearRightEdge = cell.hour >= 18;

                    return (
                      <button
                        key={`${cell.dayIndex}-${cell.hour}`}
                        type="button"
                        aria-label={`${cell.day}، ساعت ${formatHour(
                          cell.hour
                        )}، ${formatNumber(cell.orders)} سفارش`}
                        onMouseEnter={() => setActiveCell(cell)}
                        onMouseLeave={() => setActiveCell(null)}
                        onFocus={() => setActiveCell(cell)}
                        onBlur={() => setActiveCell(null)}
                        className="
                          relative h-5 min-w-0 rounded-[3px]
                          transition-all duration-150
                          hover:scale-125
                          hover:shadow-[0_0_9px_rgba(214,167,95,0.4)]
                          focus-visible:outline-none
                          focus-visible:ring-2
                          focus-visible:ring-[#D6A75F]
                        "
                        style={{
                          zIndex: isActive ? 100 : 1,
                          backgroundColor: getCellBackground(cell),
                          opacity: isAnimated ? 1 : 0.25,
                          transform: isAnimated
                            ? isActive
                              ? "scale(1.1)"
                              : undefined
                            : "scaleY(0.35)",
                          transitionDelay: `${
                            (cell.dayIndex * 24 + cell.hour) * 5
                          }ms`,
                        }}
                      >
                        {/* Custom Tooltip */}
                        <span
                          className={`
                            pointer-events-none absolute z-[100]
                            whitespace-nowrap
                            rounded-xl border
                            border-[#E8D8C3]
                            bg-white px-3 py-2
                            shadow-[0_5px_18px_rgba(101,65,35,0.14)]
                            dark:border-[#493023]
                            dark:bg-[#302016]
                            dark:shadow-[0_5px_18px_rgba(0,0,0,0.3)]
                            transition-all duration-150

                            ${
                              isNearLeftEdge
                                ? "left-0"
                                : isNearRightEdge
                                  ? "right-0"
                                  : "left-1/2 -translate-x-1/2"
                            }

                            ${
                              showTooltipAbove
                                ? "bottom-full mb-2"
                                : "top-full mt-2"
                            }

                            ${
                              isActive
                                ? "visible translate-y-0 opacity-100"
                                : showTooltipAbove
                                  ? "invisible translate-y-1 opacity-0"
                                  : "invisible -translate-y-1 opacity-0"
                            }
                          `}
                        >
                          <span className="flex flex-col gap-0.5">
                            <span className="flex items-center gap-1.5">
                              <span className="text-[9px] font-medium text-[#92765D] dark:text-[#B99C82]">
                                {cell.day}، ساعت {formatHour(cell.hour)}
                              </span>

                              {isPeak && (
                                <Crown
                                  size={12}
                                  strokeWidth={2.5}
                                  className="shrink-0 text-[#FFB900]"
                                />
                              )}
                            </span>

                            <span
                              className={`
                                flex items-center gap-1.5
                                text-[12px] font-black tabular-nums
                                ${
                                  isPeak
                                    ? "text-[#D99A00]"
                                    : "text-[#513722] dark:text-[#F1E5D8]"
                                }
                              `}
                            >
                              <span
                                className={`
                                  text-[9px] font-bold
                                  ${
                                    isPeak
                                      ? "text-[#D99A00]"
                                      : "text-[#A87954] dark:text-[#D0A77F]"
                                  }
                                `}
                              >
                                سفارش
                              </span>

                              <span>{formatNumber(cell.orders)}</span>
                            </span>
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div
          dir="rtl"
          className="
            mt-3 flex items-center justify-between gap-2
            border-t border-[#E8D8C3]
            pt-3 dark:border-[#493023]
          "
        >
          <div className="flex items-center gap-1.5">
            <TrendingUp
              size={13}
              style={{ color: statusColor }}
            />

            <span className="text-[9px] font-bold text-[#76563F] dark:text-[#C7AA8F]">
              تعداد سفارش
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="ml-1 text-[8px] text-[#A18B76] dark:text-[#9D8774]">
              کم
            </span>

            {[18, 34, 50, 66, 82].map((percentage) => (
              <span
                key={percentage}
                className="h-2.5 w-3 rounded-[2px]"
                style={{
                  backgroundColor: `color-mix(in srgb, ${statusColor} ${percentage}%, #FFF9F2)`,
                }}
              />
            ))}

            <span
              className="h-2.5 w-3 rounded-[2px]"
              style={{ backgroundColor: PEAK_COLOR }}
            />

            <span className="mr-1 text-[8px] text-[#A18B76] dark:text-[#9D8774]">
              زیاد
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
