
"use client";

import { useMemo, useState } from "react";

import UsersHeader from "./UsersHeader";
import UsersSummary from "./UsersSummary";
import UsersChart from "./UsersChart";
import UsersDetails from "./UsersDetails";

import {
  USERS_MOCK_DATA,
} from "../../data/usersMockData";

import type {
  UsersPeriod,
  UserMetric,
} from "../../data/usersMockData";

export default function UsersAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<UsersPeriod>("month");

  const [selectedMetric, setSelectedMetric] =
    useState<UserMetric>("registered");

  const [selectedPointIndex, setSelectedPointIndex] =
    useState<number | null>(0);

  const points = USERS_MOCK_DATA[selectedPeriod].points;

  const peakIndex = useMemo(() => {
    if (!points.length) return 0;

    return points.reduce(
      (bestIndex, point, index, array) =>
        point[selectedMetric] >
        (array[bestIndex]?.[selectedMetric] ?? -1)
          ? index
          : bestIndex,
      0
    );
  }, [points, selectedMetric]);

  const selectedPoint =
    selectedPointIndex !== null
      ? points[selectedPointIndex]
      : undefined;

  const handlePeriodChange = (period: UsersPeriod) => {
    setSelectedPeriod(period);
    setSelectedPointIndex(0);
  };

  const handleMetricChange = (metric: UserMetric) => {
    setSelectedMetric(metric);
    setSelectedPointIndex(0);
  };

  return (
    <div className="space-y-5">
      <UsersHeader
        period={selectedPeriod}
        metric={selectedMetric}
        onPeriodChange={handlePeriodChange}
        onMetricChange={handleMetricChange}
      />

      <UsersSummary
        points={points}
        metric={selectedMetric}
      />

      <div className="overflow-hidden rounded-2xl border border-[#E8E1D9] bg-white shadow-[0_5px_25px_rgba(30,40,30,0.035)] dark:border-[#493326] dark:bg-[#211C17]">
        <div className="border-b border-[#EDF0EC] px-5 py-4 dark:border-[#38271E]">
          <h3 className="text-sm font-extrabold text-[#344239] dark:text-[#F1E5D8]">
            نمودار {selectedMetric === "registered"
              ? "کاربران ثبت‌نام‌شده"
              : "کاربران آنلاین"}
          </h3>

          <p className="mt-1 text-[11px] text-[#929A94] dark:text-[#A99788]">
            {USERS_MOCK_DATA[selectedPeriod].description}
          </p>
        </div>

        <UsersChart
          points={points}
          metric={selectedMetric}
          selectedIndex={selectedPointIndex}
          onSelect={setSelectedPointIndex}
        />

        {selectedPoint && (
          <UsersDetails
            point={selectedPoint}
            index={selectedPointIndex ?? 0}
            totalPoints={points.length}
            peakIndex={peakIndex}
            metric={selectedMetric}
          />
        )}
      </div>
    </div>
  );
}
