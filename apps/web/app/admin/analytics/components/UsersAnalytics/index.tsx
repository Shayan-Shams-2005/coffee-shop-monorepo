
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  CalendarDays,
  ChevronDown,
  UserRoundPlus,
  Activity,
  type LucideIcon,
} from "lucide-react";

import UsersHeader from "./UsersHeader";
import UsersSummary from "./UsersSummary";
import UsersChart from "./UsersChart";
import UsersDetails from "./UsersDetails";
import UsersStatusChart from "./UsersStatusChart";
import UsersDailyChart from "./UsersDailyChart";
import UsersHeatmap from "./UsersHeatmap";

import {
  USERS_MOCK_DATA,
  USERS_PERIODS,
  USER_METRICS,
} from "../../data/usersMockData";

import type {
  UsersPeriod,
  UserMetric,
} from "../../data/usersMockData";

const METRIC_ICONS: Record<UserMetric, LucideIcon> = {
  registered: UserRoundPlus,
  online: Activity,
};

export default function UsersAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<UsersPeriod>("month");

  const [selectedMetric, setSelectedMetric] =
    useState<UserMetric>("registered");

  // Default time analysis metric: registered users
  const [selectedTimeMetric, setSelectedTimeMetric] =
    useState<UserMetric>("registered");

  const [selectedPointIndex, setSelectedPointIndex] = useState(0);

  const [isPeriodMenuOpen, setIsPeriodMenuOpen] = useState(false);

  // Independent time analytics period
  const dailyPeriod: UsersPeriod = "month";

  const periodSelectorRef = useRef<HTMLDivElement>(null);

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

  const currentData = USERS_MOCK_DATA[selectedPeriod];
  const chartPoints = currentData?.points ?? [];

  const points = useMemo(
    () => chartPoints,
    [chartPoints]
  );

  // Statistics based on the selected metric
  const statistics = useMemo(() => {
    const values = points.map(
      (point) => point[selectedMetric]
    );

    const total = values.reduce(
      (sum, value) => sum + value,
      0
    );

    const peakIndex = values.reduce(
      (highestIndex, value, index) =>
        value > (values[highestIndex] ?? -1)
          ? index
          : highestIndex,
      0
    );

    const peak = points[peakIndex] ?? {
      label: "-",
      date: "-",
      registered: 0,
      online: 0,
    };

    return {
      total,
      peak,
      peakIndex: points.length ? peakIndex : -1,
      average: points.length ? total / points.length : 0,
      pointCount: points.length,
    };
  }, [points, selectedMetric]);

  const selectedPoint = points[selectedPointIndex];

  const selectedPeriodLabel =
    USERS_PERIODS.find(
      (item) => item.id === selectedPeriod
    )?.label ?? "";

  const handlePeriodChange = (period: UsersPeriod) => {
    const nextPoints = USERS_MOCK_DATA[period]?.points ?? [];

    setSelectedPeriod(period);
    setSelectedPointIndex(
      nextPoints.length > 0 ? nextPoints.length - 1 : 0
    );

    setIsPeriodMenuOpen(false);
  };

  const handleMetricChange = (metric: UserMetric) => {
    setSelectedMetric(metric);
    setSelectedPointIndex(0);
  };

  return (
    <section className="space-y-5">

      {/* Main Page Header */}
      <UsersHeader
        title="تحلیل کاربران"
        description="بررسی عملکرد، ثبت‌نام و فعالیت کاربران فروشگاه نئو کافه"
      />

      <section
        className="
          overflow-hidden rounded-[24px]
          border border-[#E8E1D9]
          bg-white
          shadow-[0_8px_35px_rgba(35,65,90,0.045)]
          dark:border-[#3B2A20]
          dark:bg-[#24150E]
        "
      >

        {/* Users Analysis Header */}
        <div
          className="
            flex flex-col justify-between gap-5
            border-b border-[#EDF0EC]
            px-5 py-5
            dark:border-[#3B2A20]
            sm:px-6
            xl:flex-row xl:items-start
          "
        >

          {/* Title + Description */}
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              تحلیل عملکرد کاربران
            </h3>

            <p className="mt-2 text-[11px] text-[#929A94] dark:text-[#A99788]">
              بررسی تعداد کاربران ثبت‌نام‌شده، کاربران آنلاین و روند تغییرات در بازه انتخاب‌شده
            </p>
          </div>

          {/* Period & Metric Controls */}
          <div className="flex min-w-0 flex-col gap-3 xl:items-end">

            {/* Period Selector */}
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
                  className="
                    pointer-events-none absolute right-3 top-1/2 z-10
                    -translate-y-1/2
                    text-[#8B6042] dark:text-[#D0A77F]
                  "
                />

                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={isPeriodMenuOpen}
                  onClick={() =>
                    setIsPeriodMenuOpen((previous) => !previous)
                  }
                  className="
                    h-9 w-full cursor-pointer appearance-none
                    rounded-xl border border-[#E5ECE6]
                    bg-white pr-9 pl-8
                    text-[11px] font-bold text-[#76563F]
                    outline-none transition
                    hover:border-[#B99576]
                    focus:border-[#A87954]
                    focus:ring-4 focus:ring-[#A87954]/15
                    dark:border-[#3B2A20]
                    dark:bg-[#24150E]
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

                {isPeriodMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="انتخاب بازه تحلیل"
                    className="
                      absolute left-0 top-full z-50
                      w-full overflow-hidden
                      rounded-b-xl border border-t-0
                      border-[#D8C7B6] bg-white
                      py-2
                      shadow-[0_5px_12px_rgba(60,40,25,0.08)]
                      dark:border-[#493326]
                      dark:bg-[#24150E]
                      dark:shadow-[0_5px_12px_rgba(0,0,0,0.2)]
                    "
                  >
                    {USERS_PERIODS.map((item) => (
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

            {/* User Metric Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {USER_METRICS.map((item) => {
                const isActive = selectedMetric === item.id;
                const Icon = METRIC_ICONS[item.id];

                const color =
                  item.id === "registered"
                    ? "#8B72CE"
                    : "#10B981";

                const background =
                  item.id === "registered"
                    ? "rgba(139, 114, 206, 0.10)"
                    : "rgba(16, 185, 129, 0.10)";

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMetricChange(item.id)}
                    aria-pressed={isActive}
                    className={`
                      inline-flex h-9 cursor-pointer items-center
                      justify-center gap-2 rounded-xl border
                      px-3 text-[11px] font-bold
                      transition-all duration-200
                      ${
                        isActive
                          ? "shadow-sm"
                          : "border-[#E8E2DC] bg-white text-[#8A8178] hover:border-[#C8D7E0] hover:bg-[#F5F9FC] dark:border-[#493326] dark:bg-[#241811] dark:text-[#B5A394] dark:hover:bg-[#302219]"
                      }
                    `}
                    style={
                      isActive
                        ? {
                            color,
                            backgroundColor: background,
                            borderColor: `${color}65`,
                          }
                        : undefined
                    }
                  >
                    <Icon size={14} strokeWidth={2.2} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Users Summary */}
        <div className="px-4 pt-4 sm:px-5">
          <UsersSummary
            key={`${selectedPeriod}-${selectedMetric}`}
            points={points}
            metric={selectedMetric}
          />
        </div>

        {/* Users Charts */}
        <div
          dir="ltr"
          className="
            grid grid-cols-1 items-stretch gap-4 p-4
            xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]
            sm:p-5
          "
        >

          {/* Users Line Chart + Details */}
          <div
            dir="rtl"
            className="
              flex h-full min-w-0 flex-col self-stretch
              overflow-hidden rounded-2xl
              border border-[#E8E1D9]
              bg-[#FBF9FE]
              dark:border-[#3B2A20]
              dark:bg-[#21150F]
            "
          >
            <UsersChart
              key={`${selectedPeriod}-${selectedMetric}`}
              points={points}
              metric={selectedMetric}
              selectedIndex={selectedPointIndex}
              onSelect={setSelectedPointIndex}
            />

            {selectedPoint && (
              <UsersDetails
                point={selectedPoint}
                index={selectedPointIndex}
                totalPoints={points.length}
                peakIndex={statistics.peakIndex}
                average={statistics.average}
                metric={selectedMetric}
              />
            )}
          </div>

          {/* Users Comparison Chart */}
          <div
            dir="rtl"
            className="
              h-full min-w-0
              [&>*]:h-full
            "
          >
            <UsersStatusChart points={points} />
          </div>
        </div>

        {/* Independent Time Pattern Analysis */}
        <div className="border-t border-[#EDF0EC] dark:border-[#3B2A20]">

          {/* Time Analysis Header */}
          <div
            dir="rtl"
            className="
              flex flex-col gap-5
              px-5 pb-5 pt-5
              md:flex-row md:items-center md:justify-between
              sm:px-6
            "
          >

            {/* Title - Right Side */}
            <div className="min-w-0 shrink-0">
              <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
                الگوی زمانی فعالیت کاربران
              </h3>

              <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
                بررسی توزیع فعالیت کاربران در روزها و ساعات هفته اخیر
              </p>
            </div>

            {/* Metric Filter - Left Side */}
            <div className="flex min-w-0 flex-col gap-2.5 md:items-end">
              <div className="flex flex-wrap items-center gap-2">

                {USER_METRICS.map((item) => {
                  const isActive =
                    selectedTimeMetric === item.id;

                  const style =
                    item.id === "registered"
                      ? {
                          color: "#8B72CE",
                          background: "rgba(139, 114, 206, 0.10)",
                        }
                      : {
                          color: "#10B981",
                          background: "rgba(16, 185, 129, 0.10)",
                        };

                  const Icon = METRIC_ICONS[item.id];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setSelectedTimeMetric(item.id)
                      }
                      aria-pressed={isActive}
                      className={`
                        inline-flex h-8 cursor-pointer items-center
                        justify-center gap-1.5 rounded-lg border
                        px-3 text-[10px] font-bold
                        transition-all duration-200
                        ${
                          isActive
                            ? "shadow-sm"
                            : "border-[#E8E2DC] bg-white text-[#8A8178] hover:border-[#C8D7E0] hover:bg-[#F5F9FC] dark:border-[#493326] dark:bg-[#241811] dark:text-[#B5A394] dark:hover:bg-[#302219]"
                        }
                      `}
                      style={
                        isActive
                          ? {
                              color: style.color,
                              backgroundColor: style.background,
                              borderColor: `${style.color}65`,
                            }
                          : undefined
                      }
                    >
                      <Icon size={12} strokeWidth={2.2} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Daily Users Chart + Heatmap */}
          <div
            dir="ltr"
            className="
              grid grid-cols-1 gap-4 p-4
              xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]
              sm:p-5
            "
          >
            <div dir="rtl" className="min-w-0">
              <UsersDailyChart
                key={`${dailyPeriod}-${selectedTimeMetric}`}
                period={dailyPeriod}
                metric={selectedTimeMetric}
              />
            </div>

            <div dir="rtl" className="min-w-0">
              <UsersHeatmap
                key={`${dailyPeriod}-${selectedTimeMetric}`}
                period={dailyPeriod}
                metric={selectedTimeMetric}
              />
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
