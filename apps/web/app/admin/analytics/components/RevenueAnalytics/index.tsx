
"use client";

import { useMemo, useState } from "react";

import {
  REVENUE_MOCK_DATA,
  type RevenuePeriod,
} from "../../data/revenueMockData";

import RevenueHeader from "./RevenueHeader";
import RevenueSummary from "./RevenueSummary";
import RevenueChart from "./RevenueChart";
import RevenueDetails from "./RevenueDetails";

export default function RevenueAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<RevenuePeriod>("month");

  const [selectedPointIndex, setSelectedPointIndex] = useState(0);

  const currentData = REVENUE_MOCK_DATA[selectedPeriod];
  const points = currentData?.points ?? [];

  const statistics = useMemo(() => {
    const total = points.reduce((sum, point) => sum + point.amount, 0);

    const peak = points.reduce(
      (highest, point) => point.amount > highest.amount ? point : highest,
      points[0] ?? { label: "-", date: "-", amount: 0 }
    );

    return {
      total,
      peak,
      average: points.length ? total / points.length : 0,
      peakIndex: points.findIndex((point) => point === peak),
    };
  }, [points]);

  const selectedPoint = points[selectedPointIndex];

  const handlePeriodChange = (period: RevenuePeriod) => {
    const nextPoints = REVENUE_MOCK_DATA[period]?.points ?? [];

    setSelectedPeriod(period);
    setSelectedPointIndex(Math.max(0, nextPoints.length - 1));
  };

  return (
    <section className="space-y-5">
      <RevenueHeader
        period={selectedPeriod}
        onPeriodChange={handlePeriodChange}
        description={currentData?.description}
      />

      <RevenueSummary
        total={statistics.total}
        peak={statistics.peak}
        average={statistics.average}
        pointCount={points.length}
      />

      <section className="overflow-hidden rounded-[24px] border border-[#E5ECE6] bg-white shadow-[0_8px_35px_rgba(30,40,30,0.045)] dark:border-[#3B2A20] dark:bg-[#211A15]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#EDF0EC] px-5 py-5 dark:border-[#38271E] sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              روند تغییرات درآمد
            </h3>
            <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
              {currentData?.description ?? "بررسی روند درآمد در بازه انتخاب‌شده"}
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/80 px-3 py-2 dark:border-emerald-900/30 dark:bg-emerald-950/30">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(22,163,106,0.5)]" />
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
              {new Intl.NumberFormat("fa-IR").format(points.length)} نقطه اطلاعاتی
            </span>
          </div>
        </div>

        <RevenueChart
          points={points}
          peakIndex={statistics.peakIndex}
          selectedIndex={selectedPointIndex}
          onSelect={setSelectedPointIndex}
        />

        {selectedPoint && (
          <RevenueDetails
            point={selectedPoint}
            index={selectedPointIndex}
            totalPoints={points.length}
            peakIndex={statistics.peakIndex}
          />
        )}
      </section>
    </section>
  );
}
