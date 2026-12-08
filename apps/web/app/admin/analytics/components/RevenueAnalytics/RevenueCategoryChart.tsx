"use client";

import { useMemo, useState } from "react";
import {
  ChartPie,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import type {
  RevenueBreakdownData,
  RevenueBreakdownType,
  RevenueBreakdownItem,
} from "../../data/revenueCategoryMockData";

import {
  REVENUE_CATEGORY_MOCK_DATA,
} from "../../data/revenueCategoryMockData";

import {
  REVENUE_MOCK_DATA,
  REVENUE_PERIODS,
  type RevenuePeriod,
} from "../../data/revenueMockData";

interface Props {
  data: RevenueBreakdownData;
  totalRevenue: number;
  period: RevenuePeriod;
  onPeriodChange: (period: RevenuePeriod) => void;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(Math.round(value));

const RADIUS = 43;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SEGMENT_GAP = 3;

const BREAKDOWN_OPTIONS: {
  id: RevenueBreakdownType;
  label: string;
}[] = [
  { id: "categories", label: "دسته‌بندی" },
  { id: "brands", label: "برندها" },
  { id: "products", label: "محصولات" },
];

export default function RevenueCategoryChart({
  period,
  onPeriodChange,
}: Props) {
  const [selectedType, setSelectedType] =
    useState<RevenueBreakdownType>("categories");

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const data = REVENUE_CATEGORY_MOCK_DATA[period];
  const items = data[selectedType] ?? [];

  const totalRevenue = useMemo(() => {
    const points = REVENUE_MOCK_DATA[period]?.points ?? [];

    return points.reduce(
      (sum, point) => sum + point.amount,
      0
    );
  }, [period]);

  const categories = useMemo(() => {
    const totalPercentage = items.reduce(
      (sum, item) => sum + item.percentage,
      0
    );

    const remainingPercentage = Math.max(
      0,
      100 - totalPercentage
    );

    const result: RevenueBreakdownItem[] = [...items];

    if (remainingPercentage > 0) {
      result.push({
        id: "remaining",
        name: data.remainingLabels[selectedType],
        percentage: remainingPercentage,
        color: "#B7A69A",
      });
    }

    return result;
  }, [items, data.remainingLabels, selectedType]);

  const chartData = useMemo(() => {
    let currentOffset = 0;

    return categories.map((category) => {
      const amount =
        (totalRevenue * category.percentage) / 100;

      const segmentLength =
        (CIRCUMFERENCE * category.percentage) / 100;

      const segment = {
        ...category,
        amount,
        dashArray: `${Math.max(
          0,
          segmentLength - SEGMENT_GAP
        )} ${CIRCUMFERENCE}`,
        dashOffset: -currentOffset,
      };

      currentOffset += segmentLength;

      return segment;
    });
  }, [categories, totalRevenue]);

  const activeCategory =
    activeIndex !== null ? chartData[activeIndex] : null;

  const handleTypeChange = (type: RevenueBreakdownType) => {
    setSelectedType(type);
    setActiveIndex(null);
  };

  return (
    <section
      className="
        flex h-full min-h-0 min-w-0 flex-col overflow-hidden
        rounded-2xl border border-[#E8D8C3]
        bg-[#FFF9F2] p-4
        dark:border-[#493023] dark:bg-[#21150F]
        sm:p-5
      "
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#344239] dark:text-[#F1E5D8]">
            ترکیب درآمد
          </h3>

          <p className="mt-1 text-[10px] text-[#929A94] dark:text-[#A99788]">
            سهم موارد برتر از مجموع درآمد
          </p>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5EBDD] text-[#A87954] dark:bg-[#3A291E] dark:text-[#D0A77F]">
          <ChartPie size={18} strokeWidth={2} />
        </div>
      </div>

      {/* Period Selector */}
      <div className="mt-4 flex shrink-0 items-center justify-between gap-2">
        <span className="text-[10px] font-bold text-[#92765D] dark:text-[#B99C82]">
          بازه نمودار
        </span>

        <div className="relative w-36">
          <CalendarDays
            size={13}
            className="pointer-events-none absolute right-2.5 top-1/2 z-10 -translate-y-1/2 text-[#8B6042] dark:text-[#D0A77F]"
          />

          <select
            value={period}
            onChange={(event) =>
              onPeriodChange(event.target.value as RevenuePeriod)
            }
            className="
              h-8 w-full cursor-pointer appearance-none rounded-lg
              border border-[#E5ECE6] bg-white
              pr-8 pl-7 text-[10px] font-bold text-[#76563F]
              outline-none transition
              hover:border-[#B99576]
              focus:border-[#A87954]
              focus:ring-4 focus:ring-[#A87954]/15
              dark:border-[#3B2A20] dark:bg-[#24150E]
              dark:text-[#E8D8C8]
            "
          >
            {REVENUE_PERIODS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={12}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#99918A]"
          />
        </div>
      </div>

      {/* Breakdown Selector */}
      <div className="mt-3 grid shrink-0 grid-cols-3 gap-1 rounded-xl bg-[#F7F3ED] p-1 dark:bg-[#302219]">
        {BREAKDOWN_OPTIONS.map((option) => {
          const isActive = selectedType === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleTypeChange(option.id)}
              aria-pressed={isActive}
              className={`
                min-w-0 rounded-lg px-1.5 py-2
                text-[10px] font-bold transition-all duration-200
                ${
                  isActive
                    ? "bg-white text-[#76563F] shadow-sm dark:bg-[#493326] dark:text-[#F0D8BF]"
                    : "text-[#99918A] hover:text-[#76563F] dark:text-[#A99788] dark:hover:text-[#E2C3A4]"
                }
              `}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Doughnut Chart */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center py-3">
        {chartData.length > 0 ? (
          <div className="relative flex w-full max-w-[230px] items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label="نمودار سهم درآمد"
            >
              <circle
                cx="60"
                cy="60"
                r={RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="13"
                opacity="0.07"
              />

              {chartData.map((category, index) => {
                const isActive = activeIndex === index;

                return (
                  <circle
                    key={category.id}
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="none"
                    stroke={category.color}
                    strokeWidth={isActive ? 17 : 14}
                    strokeDasharray={category.dashArray}
                    strokeDashoffset={category.dashOffset}
                    strokeLinecap="butt"
                    transform="rotate(-90 60 60)"
                    className="cursor-pointer transition-all duration-300 ease-out"
                    style={{
                      opacity:
                        activeIndex === null || isActive ? 1 : 0.4,
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  />
                );
              })}
            </svg>

            {/* Center Information */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
              {activeCategory ? (
                <>
                  <span className="max-w-full truncate text-[10px] font-medium text-[#929A94] dark:text-[#A99788]">
                    {activeCategory.name}
                  </span>

                  <span className="mt-1 text-2xl font-black tabular-nums text-[#76563F] dark:text-[#E2C3A4]">
                    {formatNumber(activeCategory.percentage)}٪
                  </span>

                  <span className="mt-1 text-[9px] text-[#929A94] dark:text-[#A99788]">
                    سهم از درآمد
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[10px] font-medium text-[#929A94] dark:text-[#A99788]">
                    مجموع درآمد
                  </span>

                  <span className="mt-1 text-lg font-black text-[#76563F] dark:text-[#E2C3A4]">
                    {formatNumber(totalRevenue)}
                  </span>

                  <span className="mt-1 text-[9px] text-[#929A94] dark:text-[#A99788]">
                    تومان
                  </span>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="flex min-h-[190px] items-center justify-center text-xs text-[#99918A]">
            داده‌ای برای نمایش وجود ندارد.
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="shrink-0 space-y-2 border-t border-[#E8D8C3] pt-3 dark:border-[#493023]">
        {chartData.map((category, index) => {
          const isActive = activeIndex === index;

          return (
            <button
              key={category.id}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              className={`
                flex w-full items-center justify-between gap-2
                rounded-lg px-2 py-1.5 text-right
                transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#A87954]/40
                ${
                  isActive
                    ? "bg-[#F7F1E9] dark:bg-[#34251B]"
                    : "hover:bg-[#FAF7F2] dark:hover:bg-[#302218]"
                }
              `}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: category.color }}
                />

                <span
                  className={`
                    truncate text-[11px] font-medium
                    ${
                      isActive
                        ? "text-[#76563F] dark:text-[#E2C3A4]"
                        : "text-[#6D746F] dark:text-[#B5A394]"
                    }
                  `}
                >
                  {category.name}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="text-[10px] font-medium tabular-nums text-[#929A94] dark:text-[#A99788]">
                  {formatNumber(category.percentage)}٪
                </span>

                <span className="text-[11px] font-extrabold tabular-nums text-[#76563F] dark:text-[#D0A77F]">
                  {formatNumber(category.amount)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}