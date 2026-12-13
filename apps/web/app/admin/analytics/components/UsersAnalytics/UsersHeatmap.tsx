
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  TrendingUp,
  Crown,
} from "lucide-react";

import {
  getUsersHeatmapData,
  USERS_DAYS,
  type UsersHeatmapCell,
} from "../../data/usersHeatmapMockData";

import {
  USER_METRIC_STYLES,
} from "../../data/usersMockData";

import type {
  UserMetric,
  UsersPeriod,
} from "../../data/usersMockData";

interface Props {
  period: UsersPeriod;
  metric: UserMetric;
}

const HOURS = Array.from({ length: 24 }, (_, index) => index);

const PEAK_COLOR = "#FFB900";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(Math.round(value));

const formatHour = (hour: number) =>
  `${new Intl.NumberFormat("fa-IR", {
    minimumIntegerDigits: 2,
  }).format(hour)}:00`;

const getIntensity = (value: number, maxValue: number) => {
  if (value <= 0 || maxValue <= 0) return 0;

  const ratio = value / maxValue;

  if (ratio >= 0.8) return 5;
  if (ratio >= 0.6) return 4;
  if (ratio >= 0.4) return 3;
  if (ratio >= 0.2) return 2;

  return 1;
};

export default function UsersHeatmap({
  period,
  metric,
}: Props) {
  const [activeCell, setActiveCell] =
    useState<UsersHeatmapCell | null>(null);

  const [isAnimated, setIsAnimated] = useState(false);

  const style = USER_METRIC_STYLES[metric];

  const heatmapData = useMemo(
    () => getUsersHeatmapData(period, metric),
    [period, metric]
  );

  const maxUsers = useMemo(
    () => Math.max(...heatmapData.map((cell) => cell.users), 0),
    [heatmapData]
  );

  const peakCell = useMemo(() => {
    if (heatmapData.length === 0 || maxUsers === 0) {
      return null;
    }

    return heatmapData.reduce((highest, cell) =>
      cell.users > highest.users ? cell : highest
    );
  }, [heatmapData, maxUsers]);

  useEffect(() => {
    setIsAnimated(false);
    setActiveCell(null);

    const frame = window.requestAnimationFrame(() => {
      setIsAnimated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [period, metric]);

  const isPeakCell = (cell: UsersHeatmapCell) =>
    peakCell?.dayIndex === cell.dayIndex &&
    peakCell?.hour === cell.hour;

  const getCellBackground = (cell: UsersHeatmapCell) => {
    if (isPeakCell(cell)) return PEAK_COLOR;

    const intensity = getIntensity(cell.users, maxUsers);

    if (intensity === 0) {
      return "color-mix(in srgb, #E8D8C3 35%, #FFF9F2)";
    }

    const percentage = [0, 18, 34, 50, 66, 82][intensity];

    return `color-mix(in srgb, ${style.color} ${percentage}%, #FFF9F2)`;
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
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center rounded-xl
            "
            style={{
              backgroundColor: `color-mix(in srgb, ${style.color} 14%, white)`,
              color: style.color,
            }}
          >
            <CalendarClock size={18} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[12px] font-extrabold text-[#513722] dark:text-[#F1E5D8]">
              نقشه حرارتی فعالیت کاربران
            </h3>

            <p className="mt-1 truncate text-[9px] text-[#92765D] dark:text-[#B99C82]">
              میزان فعالیت کاربران در روزها و ساعات هفته
            </p>
          </div>
        </div>

        <span
          className="shrink-0 rounded-lg px-2.5 py-1.5 text-[9px] font-bold"
          style={{
            color: style.color,
            backgroundColor: style.background,
          }}
        >
          {style.label}
        </span>
      </div>

      <div className="p-3 sm:p-4">
        {/* Heatmap - LTR */}
        <div dir="ltr" className="w-full">
          <div
            className="
              relative isolate grid w-full min-w-0
              gap-x-1 gap-y-1.5
            "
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
            {USERS_DAYS.map((day, dayIndex) => {
              const dayCells = heatmapData.filter(
                (cell) => cell.dayIndex === dayIndex
              );

              return (
                <div
                  key={`day-${dayIndex}`}
                  className="contents"
                >
                  {/* Day Label */}
                  <div
                    dir="rtl"
                    className="
                      flex h-5 items-center justify-start
                      whitespace-nowrap text-[9px] font-bold
                      text-[#76563F] dark:text-[#C7AA8F]
                    "
                  >
                    {day}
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
                        )}، ${formatNumber(cell.users)} ${style.label}`}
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
                                {metric === "registered"
                                  ? "ثبت‌نام"
                                  : "آنلاین"}
                              </span>

                              <span>{formatNumber(cell.users)}</span>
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
              style={{ color: style.color }}
            />

            <span className="text-[9px] font-bold text-[#76563F] dark:text-[#C7AA8F]">
              {metric === "registered"
                ? "تعداد ثبت‌نام"
                : "تعداد کاربران آنلاین"}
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
                  backgroundColor: `color-mix(in srgb, ${style.color} ${percentage}%, #FFF9F2)`,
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
