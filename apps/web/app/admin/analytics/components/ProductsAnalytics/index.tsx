
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  CalendarDays,
  ChevronDown,
  CheckCircle,
  XCircle,
  Tag,
  Layers,
  type LucideIcon,
} from "lucide-react";

import {
  PRODUCTS_PERIOD_DATA,
  PRODUCTS_PERIODS,
  PRODUCT_STATUSES,
  PRODUCT_STATUS_STYLES,
} from "../../data/productsMockData";

import type {
  ProductStatus,
  ProductsPeriod,
} from "../../data/productsMockData";

import type {
  ProductsTimeStatus,
} from "../../data/ProductsHeatmapMockData";

import ProductsHeader from "./ProductsHeader";
import ProductsSummary from "./ProductsSummary";
import ProductsChart from "./ProductsChart";
import ProductsDetails from "./ProductsDetails";
import ProductsStatusChart from "./ProductsStatusChart";
import ProductsDailyChart from "./ProductsDailyChart";
import ProductsHeatmap from "./ProductsHeatmap";

const STATUS_ICONS: Record<ProductStatus, LucideIcon> = {
  all: Layers,
  available: CheckCircle,
  discounted: Tag,
  unavailable: XCircle,
};

const ALL_STATUS_TAB_CLASS =
  "border-[#F4B91E]/60 bg-[#FFF3CC] text-[#D99D08] shadow-sm dark:border-[#F4B91E]/50 dark:bg-[#3A2D18] dark:text-[#F4B91E]";

const INACTIVE_TAB_CLASS =
  "border-[#E8E2DC] bg-white text-[#8A8178] hover:border-[#D8C7B6] hover:bg-[#FFF9F2] dark:border-[#493326] dark:bg-[#241811] dark:text-[#B5A394] dark:hover:bg-[#302219]";

export default function ProductsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<ProductsPeriod>("month");

  const [selectedStatus, setSelectedStatus] =
    useState<ProductStatus>("all");

  const [selectedTimeStatus, setSelectedTimeStatus] =
    useState<ProductsTimeStatus>("all");

  const [selectedPointIndex, setSelectedPointIndex] =
    useState(0);

  const [isPeriodMenuOpen, setIsPeriodMenuOpen] =
    useState(false);

  const dailyPeriod: ProductsPeriod = "month";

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

  // Selected period data
  const currentData = PRODUCTS_PERIOD_DATA[selectedPeriod];
  const chartPoints = currentData?.points ?? [];

  const points = useMemo(
    () => chartPoints,
    [chartPoints]
  );

  // Statistics based on the selected product status
  const statistics = useMemo(() => {
    const values = points.map(
      (point) => point.counts[selectedStatus] ?? 0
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
        all: 0,
        available: 0,
        discounted: 0,
        unavailable: 0,
      },
    };

    return {
      total,
      peak,
      peakIndex: points.length > 0 ? peakIndex : -1,
      average: points.length > 0 ? total / points.length : 0,
      pointCount: points.length,
    };
  }, [points, selectedStatus]);

  // Keep selected index inside the current data range
  const safeSelectedPointIndex =
    points.length > 0
      ? Math.min(selectedPointIndex, points.length - 1)
      : 0;

  const selectedPoint = points[safeSelectedPointIndex];

  // Change main chart period
  const handlePeriodChange = (period: ProductsPeriod) => {
    const nextPoints =
      PRODUCTS_PERIOD_DATA[period]?.points ?? [];

    setSelectedPeriod(period);

    setSelectedPointIndex(
      nextPoints.length > 0 ? nextPoints.length - 1 : 0
    );

    setIsPeriodMenuOpen(false);
  };

  // Change main chart status
  const handleStatusChange = (status: ProductStatus) => {
    setSelectedStatus(status);
    setSelectedPointIndex(0);
  };

  const selectedPeriodLabel =
    PRODUCTS_PERIODS.find(
      (item) => item.id === selectedPeriod
    )?.label ?? "";

  return (
    <section className="space-y-5">
      {/* Main Page Header */}
      <ProductsHeader
        title="تحلیل محصولات"
        description="بررسی عملکرد و وضعیت محصولات فروشگاه نئو کافه"
      />

      <section
        className="
          overflow-hidden rounded-[24px]
          border border-[#E8D8C3]
          bg-white
          shadow-[0_8px_35px_rgba(101,65,35,0.045)]
          dark:border-[#3B2A20]
          dark:bg-[#24150E]
        "
      >
        {/* Products Analysis Header */}
        <div
          className="
            flex flex-col justify-between gap-5
            border-b border-[#E8D8C3]
            px-5 py-5
            dark:border-[#3B2A20]
            sm:px-6
            xl:flex-row xl:items-start
          "
        >
          {/* Title + Description */}
          <div className="min-w-0">
            <h3 className="text-base font-extrabold text-[#513722] dark:text-[#F1E5D8]">
              تحلیل عملکرد محصولات
            </h3>

            <p className="mt-2 text-[11px] text-[#92765D] dark:text-[#A99788]">
              بررسی تعداد محصولات، روند تغییرات و وضعیت موجودی در بازه انتخاب‌شده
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
                  className="
                    pointer-events-none absolute right-3 top-1/2
                    z-10 -translate-y-1/2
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
                    rounded-xl border border-[#E5D8C9]
                    bg-[#FFF9F2] pr-9 pl-8
                    text-[11px] font-bold text-[#76563F]
                    outline-none transition
                    hover:border-[#B99576]
                    focus:border-[#A87954]
                    focus:ring-4 focus:ring-[#A87954]/15
                    dark:border-[#493326]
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
                    {PRODUCTS_PERIODS.map((item) => (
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

            {/* Product Status Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {PRODUCT_STATUSES.map((item) => {
                const isActive = selectedStatus === item.id;
                const isAll = item.id === "all";
                const style = PRODUCT_STATUS_STYLES[item.id];
                const Icon = STATUS_ICONS[item.id];

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleStatusChange(item.id)}
                    aria-pressed={isActive}
                    className={`
                      inline-flex h-9 cursor-pointer
                      items-center justify-center gap-2
                      rounded-xl border px-3
                      text-[11px] font-bold
                      transition-all duration-200
                      ${
                        isActive
                          ? isAll
                            ? ALL_STATUS_TAB_CLASS
                            : "shadow-sm"
                          : INACTIVE_TAB_CLASS
                      }
                    `}
                    style={
                      isActive && !isAll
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

        {/* Products Summary */}
        <div className="px-4 pt-4 sm:px-5">
          <ProductsSummary
            key={`${selectedPeriod}-${selectedStatus}`}
            points={points}
            status={selectedStatus}
          />
        </div>

        {/* Products Charts */}
        <div
          dir="ltr"
          className="
            grid grid-cols-1 items-stretch gap-4 p-4
            xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]
            sm:p-5
          "
        >
          {/* Products Line Chart + Details */}
          <div
            dir="rtl"
            className="
              flex h-full min-w-0 flex-col self-stretch
              overflow-hidden rounded-2xl
              border border-[#E8D8C3]
              bg-[#FFF9F2]
              dark:border-[#3B2A20]
              dark:bg-[#21150F]
            "
          >
            <ProductsChart
              key={`${selectedPeriod}-${selectedStatus}`}
              points={points}
              status={selectedStatus}
              selectedIndex={safeSelectedPointIndex}
              onSelect={setSelectedPointIndex}
            />

            {selectedPoint && (
              <ProductsDetails
                point={selectedPoint}
                index={safeSelectedPointIndex}
                totalPoints={points.length}
                peakIndex={statistics.peakIndex}
                average={statistics.average}
                status={selectedStatus}
              />
            )}
          </div>

          {/* Products Status Chart */}
          <div
            dir="rtl"
            className="
              h-full min-w-0
              [&>*]:h-full
            "
          >
            <ProductsStatusChart points={points} />
          </div>
        </div>

        {/* Independent Time Pattern Analysis */}
        <div className="border-t border-[#E8D8C3] dark:border-[#3B2A20]">
          {/* Time Analysis Header */}
          <div
            dir="rtl"
            className="
              flex flex-col gap-5 px-5 pb-5 pt-5
              md:flex-row md:items-center md:justify-between
              sm:px-6
            "
          >
            {/* Title */}
            <div className="min-w-0 shrink-0">
              <h3 className="text-base font-extrabold text-[#513722] dark:text-[#F1E5D8]">
                الگوی زمانی محصولات
              </h3>

              <p className="mt-1.5 text-[11px] text-[#92765D] dark:text-[#A99788]">
                بررسی توزیع تغییرات محصولات در روزها و ساعات هفته اخیر
              </p>
            </div>

            {/* Time Status Filter */}
            <div className="flex min-w-0 flex-col gap-2.5 md:items-end">
              <div className="flex flex-wrap items-center gap-2">
                {PRODUCT_STATUSES.map((item) => {
                  const isActive = selectedTimeStatus === item.id;
                  const isAll = item.id === "all";
                  const style = PRODUCT_STATUS_STYLES[item.id];
                  const Icon = STATUS_ICONS[item.id];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTimeStatus(item.id)}
                      aria-pressed={isActive}
                      className={`
                        inline-flex h-8 cursor-pointer
                        items-center justify-center gap-1.5
                        rounded-lg border px-3
                        text-[10px] font-bold
                        transition-all duration-200
                        ${
                          isActive
                            ? isAll
                              ? ALL_STATUS_TAB_CLASS
                              : "shadow-sm"
                            : INACTIVE_TAB_CLASS
                        }
                      `}
                      style={
                        isActive && !isAll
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

          {/* Daily Products Chart + Heatmap */}
          <div
            dir="ltr"
            className="
              grid grid-cols-1 gap-4 p-4
              xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]
              sm:p-5
            "
          >
            <div dir="rtl" className="min-w-0">
              <ProductsDailyChart
                key={`${dailyPeriod}-${selectedTimeStatus}`}
                period={dailyPeriod}
                status={selectedTimeStatus}
              />
            </div>

            <div dir="rtl" className="min-w-0">
              <ProductsHeatmap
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
