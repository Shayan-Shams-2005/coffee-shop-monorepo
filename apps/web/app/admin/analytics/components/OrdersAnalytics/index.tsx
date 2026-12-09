
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  CalendarDays,
  ChevronDown,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

import {
  ORDERS_MOCK_DATA,
  ORDERS_PERIODS,
  ORDER_STATUSES,
  ORDER_STATUS_STYLES,
  ORDER_ALL_STYLE,
  getOrderCount,
} from "../../data/ordersMockData";

import type {
  OrderStatus,
  OrderChartStatus,
  OrdersPeriod,
} from "../../data/ordersMockData";

import type {
  OrdersTimeStatus,
} from "../../data/ordersHeatmapMockData";

import OrdersHeader from "./OrdersHeader";
import OrdersSummary from "./OrdersSummary";
import OrdersChart from "./OrdersChart";
import OrdersDetails from "./OrdersDetails";
import OrdersStatusChart from "./OrdersStatusChart";
import OrdersDailyChart from "./OrdersDailyChart";
import OrdersHeatmap from "./OrdersHeatmap";

const STATUS_ICONS: Record<OrderStatus, LucideIcon> = {
  current: Clock,
  delivered: CheckCircle,
  cancelled: XCircle,
  returned: RotateCcw,
};

export default function OrdersAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<OrdersPeriod>("month");

  const [selectedStatus, setSelectedStatus] =
    useState<OrderChartStatus>("all");

  const [selectedTimeStatus, setSelectedTimeStatus] =
    useState<OrdersTimeStatus>("all");

  const [selectedPointIndex, setSelectedPointIndex] = useState(0);
  const [isPeriodMenuOpen, setIsPeriodMenuOpen] = useState(false);

  const dailyPeriod: OrdersPeriod = "month";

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

  const currentData = ORDERS_MOCK_DATA[selectedPeriod];
  const chartPoints = currentData?.points ?? [];

  const points = useMemo(
    () => chartPoints,
    [chartPoints]
  );

  // Statistics based on the selected status or all statuses
  const statistics = useMemo(() => {
    const values = points.map((point) =>
      getOrderCount(point, selectedStatus)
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
      counts: {
        current: 0,
        delivered: 0,
        cancelled: 0,
        returned: 0,
      },
    };

    return {
      total,
      peak,
      peakIndex: points.length ? peakIndex : -1,
      average: points.length ? total / points.length : 0,
      pointCount: points.length,
    };
  }, [points, selectedStatus]);

  const selectedPoint = points[selectedPointIndex];

  const handlePeriodChange = (period: OrdersPeriod) => {
    const nextPoints = ORDERS_MOCK_DATA[period]?.points ?? [];

    setSelectedPeriod(period);
    setSelectedPointIndex(
      nextPoints.length > 0 ? nextPoints.length - 1 : 0
    );

    setIsPeriodMenuOpen(false);
  };

  const handleStatusChange = (status: OrderChartStatus) => {
    setSelectedStatus(status);
    setSelectedPointIndex(0);
  };

  const selectedPeriodLabel =
    ORDERS_PERIODS.find((item) => item.id === selectedPeriod)?.label ?? "";

  return (
    <section className="space-y-5">
      {/* Main Page Header */}
      <OrdersHeader
        title="تحلیل سفارشات"
        description="بررسی عملکرد و وضعیت سفارشات فروشگاه نئو کافه"
      />

      <section className="overflow-hidden rounded-[24px] border border-[#DCE8F0] bg-white shadow-[0_8px_35px_rgba(35,65,90,0.045)] dark:border-[#3B2A20] dark:bg-[#24150E]">

        {/* Orders Analysis Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#E8EFF4] px-5 py-5 dark:border-[#3B2A20] sm:px-6 xl:flex-row xl:items-start">

          {/* Title + Description */}
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-[#344653] dark:text-[#F1E5D8]">
              تحلیل عملکرد سفارشات
            </h3>

            <p className="mt-2 text-[11px] text-[#929DA5] dark:text-[#A99788]">
              بررسی تعداد سفارشات، روند تغییرات و وضعیت سفارش‌ها در بازه انتخاب‌شده
            </p>
          </div>

          {/* Period & Status Controls */}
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
                  className="pointer-events-none absolute right-3 top-1/2 z-10 -translate-y-1/2 text-[#8B6042] dark:text-[#D0A77F]"
                />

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
                    {ORDERS_PERIODS.map((item) => (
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

            {/* Order Status Tabs */}
            <div className="flex flex-wrap items-center gap-2">

              {/* All Orders */}
              <button
                type="button"
                onClick={() => handleStatusChange("all")}
                aria-pressed={selectedStatus === "all"}
                className={`
                  inline-flex h-9 cursor-pointer items-center
                  justify-center gap-2 rounded-xl border
                  px-3 text-[11px] font-bold
                  transition-all duration-200
                  ${
                    selectedStatus === "all"
                      ? "shadow-sm"
                      : "border-[#E8E2DC] bg-white text-[#8A8178] hover:border-[#C8D7E0] hover:bg-[#F5F9FC] dark:border-[#493326] dark:bg-[#241811] dark:text-[#B5A394] dark:hover:bg-[#302219]"
                  }
                `}
                style={
                  selectedStatus === "all"
                    ? {
                        color: ORDER_ALL_STYLE.color,
                        backgroundColor: ORDER_ALL_STYLE.background,
                        borderColor: `${ORDER_ALL_STYLE.color}65`,
                      }
                    : undefined
                }
              >
                <ShoppingBag size={14} strokeWidth={2.2} />
                <span>همه سفارشات</span>
              </button>

              {ORDER_STATUSES.map((item) => {
                const isActive = selectedStatus === item.id;
                const style = ORDER_STATUS_STYLES[item.id];
                const Icon = STATUS_ICONS[item.id];

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleStatusChange(item.id)}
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
                            color: style.color,
                            backgroundColor: style.background,
                            borderColor: `${style.color}65`,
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

        {/* Orders Summary */}
        <div className="px-4 pt-4 sm:px-5">
          <OrdersSummary
            key={`${selectedPeriod}-${selectedStatus}`}
            points={points}
            status={selectedStatus}
          />
        </div>

        {/* Orders Charts */}
        <div
          dir="ltr"
          className="
            grid grid-cols-1 items-stretch gap-4 p-4
            xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]
            sm:p-5
          "
        >
          {/* Orders Line Chart + Details */}
          <div
            dir="rtl"
            className="
              flex h-full min-w-0 flex-col self-stretch overflow-hidden
              rounded-2xl border border-[#DCE8F0]
              bg-[#FFF9F2]
              dark:border-[#3B2A20]
              dark:bg-[#21150F]
            "
          >
            <OrdersChart
              key={`${selectedPeriod}-${selectedStatus}`}
              points={points}
              status={selectedStatus}
              selectedIndex={selectedPointIndex}
              onSelect={setSelectedPointIndex}
            />

            {selectedPoint && (
              <OrdersDetails
                point={selectedPoint}
                index={selectedPointIndex}
                totalPoints={points.length}
                peakIndex={statistics.peakIndex}
                average={statistics.average}
                status={selectedStatus}
              />
            )}
          </div>

          {/* Orders Status Chart */}
          <div
            dir="rtl"
            className="
              h-full min-w-0
              [&>*]:h-full
            "
          >
            <OrdersStatusChart points={points} />
          </div>
        </div>

        {/* Independent Time Pattern Analysis */}
        <div className="border-t border-[#E8EFF4] dark:border-[#3B2A20]">

          {/* Time Analysis Header */}
          <div
            dir="rtl"
            className="
              flex flex-col gap-5 px-5 pb-5 pt-5
              md:flex-row md:items-center md:justify-between
              sm:px-6
            "
          >
            {/* Title - Right Side */}
            <div className="min-w-0 shrink-0">
              <h3 className="text-base font-extrabold text-[#344653] dark:text-[#F1E5D8]">
                الگوی زمانی سفارشات
              </h3>

              <p className="mt-1.5 text-[11px] text-[#929DA5] dark:text-[#A99788]">
                بررسی توزیع سفارشات در روزها و ساعات هفته اخیر
              </p>
            </div>

            {/* Status Filter - Left Side */}
            <div className="flex min-w-0 flex-col gap-2.5 md:items-end">
              <div className="flex flex-wrap items-center gap-2">

                {/* All Orders */}
                <button
                  type="button"
                  onClick={() => setSelectedTimeStatus("all")}
                  aria-pressed={selectedTimeStatus === "all"}
                  className={`
                    inline-flex h-8 cursor-pointer items-center
                    justify-center rounded-lg border px-3
                    text-[10px] font-bold transition-all duration-200
                    ${
                      selectedTimeStatus === "all"
                        ? "border-[#3988B8]/40 bg-[#EAF3F9] text-[#397DA5] shadow-sm dark:border-[#8FC7E8]/40 dark:bg-[#263A48] dark:text-[#8FC7E8]"
                        : "border-[#E8E2DC] bg-white text-[#8A8178] hover:border-[#C8D7E0] hover:bg-[#F5F9FC] dark:border-[#493326] dark:bg-[#241811] dark:text-[#B5A394] dark:hover:bg-[#302219]"
                    }
                  `}
                >
                  همه سفارشات
                </button>

                {ORDER_STATUSES.map((item) => {
                  const isActive = selectedTimeStatus === item.id;
                  const style = ORDER_STATUS_STYLES[item.id];
                  const Icon = STATUS_ICONS[item.id];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTimeStatus(item.id)}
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

          {/* Daily Orders Chart + Heatmap */}
          <div
            dir="ltr"
            className="
              grid grid-cols-1 gap-4 p-4
              xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]
              sm:p-5
            "
          >
            <div dir="rtl" className="min-w-0">
              <OrdersDailyChart
                key={`${dailyPeriod}-${selectedTimeStatus}`}
                period={dailyPeriod}
                status={selectedTimeStatus}
              />
            </div>

            <div dir="rtl" className="min-w-0">
              <OrdersHeatmap
                key={`${dailyPeriod}-${selectedTimeStatus}`}
                period={dailyPeriod}
                status={selectedTimeStatus}
              />
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
