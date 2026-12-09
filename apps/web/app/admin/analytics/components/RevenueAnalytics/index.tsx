
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";

import {
  REVENUE_MOCK_DATA,
  REVENUE_PERIODS,
  type RevenuePeriod,
} from "../../data/revenueMockData";

import RevenueHeader from "./RevenueHeader";
import RevenueSummary from "./RevenueSummary";
import RevenueChart from "./RevenueChart";
import RevenueDetails from "./RevenueDetails";
import RevenueCategoryChart from "./RevenueCategoryChart";
import RevenueHeatmap from "./RevenueHeatmap";
import RevenueDailyChart from "./RevenueDailyChart";

export default function RevenueAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<RevenuePeriod>("month");

  const [selectedPointIndex, setSelectedPointIndex] = useState(0);
  const [isPeriodMenuOpen, setIsPeriodMenuOpen] = useState(false);

  // Independent period for the daily chart and heatmap
  const dailyPeriod: RevenuePeriod = "month";

  const leftColumnRef = useRef<HTMLDivElement>(null);
  const periodSelectorRef = useRef<HTMLDivElement>(null);

  const [leftColumnHeight, setLeftColumnHeight] = useState(0);

  useEffect(() => {
    const element = leftColumnRef.current;

    if (!element) return;

    const updateHeight = () => {
      setLeftColumnHeight(element.getBoundingClientRect().height);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Close period menu when clicking outside or pressing Escape
  useEffect(() => {
    if (!isPeriodMenuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        periodSelectorRef.current &&
        !periodSelectorRef.current.contains(event.target as Node)
      ) {
        setIsPeriodMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPeriodMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isPeriodMenuOpen]);

  const currentData = REVENUE_MOCK_DATA[selectedPeriod];
  const chartPoints = currentData?.points ?? [];

  const statistics = useMemo(() => {
    const total = chartPoints.reduce(
      (sum, point) => sum + point.amount,
      0
    );

    const peakIndex = chartPoints.reduce(
      (highestIndex, point, index) =>
        point.amount > (chartPoints[highestIndex]?.amount ?? 0)
          ? index
          : highestIndex,
      0
    );

    const peak = chartPoints[peakIndex] ?? {
      label: "-",
      date: "-",
      amount: 0,
    };

    return {
      total,
      peak,
      peakIndex: chartPoints.length ? peakIndex : -1,
      average: chartPoints.length ? total / chartPoints.length : 0,
      pointCount: chartPoints.length,
    };
  }, [chartPoints]);

  const selectedPoint = chartPoints[selectedPointIndex];

  const handlePeriodChange = (period: RevenuePeriod) => {
    const nextPoints = REVENUE_MOCK_DATA[period]?.points ?? [];

    setSelectedPeriod(period);
    setSelectedPointIndex(
      nextPoints.length > 0 ? nextPoints.length - 1 : 0
    );

    setIsPeriodMenuOpen(false);
  };

  const categoryChartStyle: CSSProperties = {
    "--category-chart-height":
      leftColumnHeight > 0 ? `${leftColumnHeight}px` : "auto",
  } as CSSProperties;

  const selectedPeriodLabel =
    REVENUE_PERIODS.find((item) => item.id === selectedPeriod)?.label ??
    "";

  return (
    <section className="space-y-5">
      <RevenueHeader />

      <section className="overflow-hidden rounded-[24px] border border-[#E5ECE6] bg-white shadow-[0_8px_35px_rgba(30,40,30,0.045)] dark:border-[#3B2A20] dark:bg-[#24150E]">
        {/* Revenue Analysis Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5ECE6] px-5 py-5 dark:border-[#3B2A20] sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              تحلیل عملکرد درآمد
            </h3>

            <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
              بررسی درآمد، روند تغییرات و ترکیب فروش در بازه انتخاب‌شده
            </p>
          </div>

          {/* Shared Period Selector */}
          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap text-[11px] font-bold text-[#92765D] dark:text-[#B99C82]">
              بازه تحلیل
            </span>

            <div
              ref={periodSelectorRef}
              className="relative w-40"
            >
              <CalendarDays
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 z-10 -translate-y-1/2 text-[#8B6042] dark:text-[#D0A77F]"
              />

              {/* Selector Button */}
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isPeriodMenuOpen}
                onClick={() =>
                  setIsPeriodMenuOpen((previous) => !previous)
                }
                className="
                  h-9 w-full cursor-pointer appearance-none rounded-xl
                  border border-[#E5ECE6] bg-white
                  pr-9 pl-8 text-[11px] font-bold text-[#76563F]
                  outline-none transition
                  hover:border-[#B99576]
                  focus:border-[#A87954]
                  focus:ring-4 focus:ring-[#A87954]/15
                  dark:border-[#3B2A20] dark:bg-[#24150E]
                  dark:text-[#E8D8C8]
                "
              >
                {selectedPeriodLabel}
              </button>

              <ChevronDown
                size={13}
                className={`
                  pointer-events-none absolute left-3 top-1/2
                  -translate-y-1/2 text-[#99918A]
                  transition-transform duration-200
                  ${isPeriodMenuOpen ? "rotate-180" : ""}
                `}
              />

              {/* Period Options */}
              {isPeriodMenuOpen && (
                <div
                  role="listbox"
                  aria-label="انتخاب بازه تحلیل"
                  className="
                    absolute left-0 top-full z-50
                    w-full overflow-hidden
                    rounded-b-xl border border-t-0
                    border-[#D8C7B6] bg-white
                    py-2 shadow-[0_5px_12px_rgba(60,40,25,0.08)]
                    dark:border-[#493326] dark:bg-[#24150E]
                    dark:shadow-[0_5px_12px_rgba(0,0,0,0.2)]
                  "
                >
                  {REVENUE_PERIODS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={selectedPeriod === item.id}
                      onClick={() => handlePeriodChange(item.id)}
                      className="
                        flex h-9 w-full cursor-pointer
                        items-center justify-start
                        px-3 text-right text-[11px] font-bold
                        text-[#76563F]
                        transition-colors duration-150
                        hover:bg-[#F1E8DE]
                        hover:text-[#5C3D29]
                        dark:text-[#E8D8C8]
                        dark:hover:bg-[#493326]
                        dark:hover:text-[#FFF2E2]
                      "
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Revenue Summary */}
        <div className="px-4 pt-4 sm:px-5">
          <RevenueSummary
            key={selectedPeriod}
            total={statistics.total}
            peak={statistics.peak}
            average={statistics.average}
            pointCount={statistics.pointCount}
          />
        </div>

        {/* Revenue Charts */}
        <div
          dir="ltr"
          className="
            grid grid-cols-1 items-start gap-4 p-4
            xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]
            sm:p-5
          "
        >
          {/* Revenue Line Chart + Details */}
          <div
            ref={leftColumnRef}
            dir="rtl"
            className="
              flex min-w-0 flex-col self-start overflow-hidden
              rounded-2xl border border-[#E5ECE6]
              dark:border-[#3B2A20]
            "
          >
            <RevenueChart
              key={selectedPeriod}
              points={chartPoints}
              peakIndex={statistics.peakIndex}
              selectedIndex={selectedPointIndex}
              onSelect={setSelectedPointIndex}
            />

            {selectedPoint && (
              <RevenueDetails
                point={selectedPoint}
                index={selectedPointIndex}
                totalPoints={chartPoints.length}
                peakIndex={statistics.peakIndex}
                average={statistics.average}
              />
            )}
          </div>

          {/* Revenue Category Chart */}
          <div
            dir="rtl"
            style={categoryChartStyle}
            className="
              min-w-0
              xl:h-[var(--category-chart-height)]
              xl:min-h-0
            "
          >
            <RevenueCategoryChart
              totalRevenue={statistics.total}
              period={selectedPeriod}
            />
          </div>
        </div>

        {/* Independent Time Pattern Analysis */}
        <div className="border-t border-[#E5ECE6] dark:border-[#3B2A20]">
          <div className="px-5 pb-1 pt-5 sm:px-6">
            <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              الگوی زمانی درآمد
            </h3>

            <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
              بررسی توزیع درآمد در روزهای هفته و ساعات مختلف؛ این تحلیل مستقل از بازه انتخابی بخش عملکرد درآمد است.
            </p>
          </div>

          {/* Daily Revenue Chart + Heatmap */}
          <div
            dir="ltr"
            className="
              grid grid-cols-1 gap-4 p-4
              xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]
              sm:p-5
            "
          >
            <div dir="rtl" className="min-w-0">
              <RevenueDailyChart period={dailyPeriod} />
            </div>

            <div dir="rtl" className="min-w-0">
              <RevenueHeatmap period={dailyPeriod} />
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
