"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";

import {
  REVENUE_MOCK_DATA,
  type RevenuePeriod,
} from "../../data/revenueMockData";

import { REVENUE_CATEGORY_MOCK_DATA } from "../../data/revenueCategoryMockData";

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

  const [chartPeriod, setChartPeriod] =
    useState<RevenuePeriod>("month");

  const [categoryPeriod, setCategoryPeriod] =
    useState<RevenuePeriod>("month");

  const leftColumnRef = useRef<HTMLDivElement>(null);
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

  const currentData = REVENUE_MOCK_DATA[selectedPeriod];
  const points = currentData?.points ?? [];

  const chartData = REVENUE_MOCK_DATA[chartPeriod];
  const chartPoints = chartData?.points ?? [];

  const categoryData =
    REVENUE_CATEGORY_MOCK_DATA[categoryPeriod];

  const statistics = useMemo(() => {
    const total = points.reduce(
      (sum, point) => sum + point.amount,
      0
    );

    const peak = points.reduce(
      (highest, point) =>
        point.amount > highest.amount ? point : highest,
      points[0] ?? { label: "-", date: "-", amount: 0 }
    );

    return {
      total,
      peak,
      average: points.length ? total / points.length : 0,
      peakIndex: points.findIndex((point) => point === peak),
    };
  }, [points]);

  const chartStatistics = useMemo(() => {
    const peakIndex = chartPoints.reduce(
      (highestIndex, point, index) =>
        point.amount > (chartPoints[highestIndex]?.amount ?? 0)
          ? index
          : highestIndex,
      0
    );

    return { peakIndex };
  }, [chartPoints]);

  const selectedPoint = chartPoints[selectedPointIndex];

  const handleChartPeriodChange = (period: RevenuePeriod) => {
    const nextPoints = REVENUE_MOCK_DATA[period]?.points ?? [];

    setChartPeriod(period);
    setSelectedPointIndex(Math.max(0, nextPoints.length - 1));
  };

  const categoryChartStyle: CSSProperties = {
    "--category-chart-height":
      leftColumnHeight > 0 ? `${leftColumnHeight}px` : "auto",
  } as CSSProperties;

  return (
    <section className="space-y-5">
      <RevenueHeader />

      <RevenueSummary
        total={statistics.total}
        peak={statistics.peak}
        average={statistics.average}
        pointCount={points.length}
      />

      <section className="overflow-hidden rounded-[24px] border border-[#E5ECE6] bg-white shadow-[0_8px_35px_rgba(30,40,30,0.045)] dark:border-[#3B2A20] dark:bg-[#24150E]">
        {/* Chart Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-[#E5ECE6] px-5 py-5 dark:border-[#3B2A20] sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              روند تغییرات درآمد
            </h3>

            <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
              {chartData?.description ??
                "بررسی روند درآمد در بازه انتخاب‌شده"}
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/80 px-3 py-2 dark:border-emerald-900/30 dark:bg-emerald-950/30">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(22,163,106,0.5)]" />

            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
              {new Intl.NumberFormat("fa-IR").format(chartPoints.length)} نقطه اطلاعاتی
            </span>
          </div>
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
              points={chartPoints}
              peakIndex={chartStatistics.peakIndex}
              selectedIndex={selectedPointIndex}
              onSelect={setSelectedPointIndex}
              period={chartPeriod}
              onPeriodChange={handleChartPeriodChange}
            />

            {selectedPoint && (
              <RevenueDetails
                point={selectedPoint}
                index={selectedPointIndex}
                totalPoints={chartPoints.length}
                peakIndex={chartStatistics.peakIndex}
                average={
                  chartPoints.length
                    ? chartPoints.reduce(
                        (sum, point) => sum + point.amount,
                        0
                      ) / chartPoints.length
                    : 0
                }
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
              data={categoryData}
              totalRevenue={statistics.total}
              period={categoryPeriod}
              onPeriodChange={setCategoryPeriod}
            />
          </div>
        </div>

        {/* Daily Revenue Chart + Heatmap */}
        <div
          dir="ltr"
          className="
            grid grid-cols-1 gap-4
            border-t border-[#E5ECE6]
            p-4 dark:border-[#3B2A20]
            xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]
            sm:p-5
          "
        >
          <div dir="rtl" className="min-w-0">
            <RevenueDailyChart period={selectedPeriod} />
          </div>

          <div dir="rtl" className="min-w-0">
            <RevenueHeatmap period={selectedPeriod} />
          </div>
        </div>
      </section>
    </section>
  );
}