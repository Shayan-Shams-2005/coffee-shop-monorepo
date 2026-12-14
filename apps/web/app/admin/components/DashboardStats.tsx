
"use client";

import { useId, useState } from "react";
import Link from "next/link";

import {
  ChevronDown,
  BadgePercent,
  Package,
  PackageX,
  UserRound,
  Users,
  Wallet,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  ChartNoAxesCombined,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";

import {
  DASHBOARD_METRICS,
  type DashboardMetricId,
  type DashboardMetricOption,
} from "../constants";

import { REVENUE_MOCK_DATA } from "../analytics/data/revenueMockData";
import {
  ORDERS_MOCK_DATA,
  getOrderCount,
  type OrderChartStatus,
} from "../analytics/data/ordersMockData";
import { USERS_MOCK_DATA } from "../analytics/data/usersMockData";
import { PRODUCTS_PERIOD_DATA } from "../analytics/data/productsMockData";

// ==========================================
// Initial Filters
// ==========================================

const INITIAL_FILTERS: Record<DashboardMetricId, string> = {
  revenue: "month",
  orders: "current",
  users: "all",
  products: "all",
};

const FALLBACK_OPTION: DashboardMetricOption = {
  value: "",
  label: "",
  result: "۰",
  description: "اطلاعاتی برای نمایش وجود ندارد",
};

// ==========================================
// Metric Visuals
// ==========================================

interface MetricVisual {
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  hover: string;
  showOnlineIndicator?: boolean;
}

type MetricOptionStyles = {
  revenue: Record<
    "today" | "week" | "month" | "year" | "total",
    MetricVisual
  >;
  orders: Record<
    "current" | "delivered" | "cancelled" | "returned",
    MetricVisual
  >;
  users: Record<"all" | "online", MetricVisual>;
  products: Record<
    "all" | "discounted" | "outOfStock" | "inStock",
    MetricVisual
  >;
};

const METRIC_OPTION_STYLES: MetricOptionStyles = {
  revenue: {
    today: {
      icon: Wallet,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    },
    week: {
      icon: Wallet,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    },
    month: {
      icon: Wallet,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    },
    year: {
      icon: Wallet,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    },
    total: {
      icon: Wallet,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    },
  },

  orders: {
    current: {
      icon: Clock,
      iconColor: "text-blue-500 dark:text-blue-400",
      iconBg: "bg-blue-500/15 dark:bg-blue-500/10",
      hover:
        "group-hover:bg-blue-500 group-hover:text-white dark:group-hover:bg-blue-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-blue-500/30",
    },
    delivered: {
      icon: CheckCircle,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
    },
    cancelled: {
      icon: XCircle,
      iconColor: "text-red-500 dark:text-red-400",
      iconBg: "bg-red-500/15 dark:bg-red-500/10",
      hover:
        "group-hover:bg-red-500 group-hover:text-white dark:group-hover:bg-red-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-red-500/30",
    },
    returned: {
      icon: RotateCcw,
      iconColor: "text-orange-500 dark:text-orange-400",
      iconBg: "bg-orange-500/15 dark:bg-orange-500/10",
      hover:
        "group-hover:bg-orange-500 group-hover:text-white dark:group-hover:bg-orange-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-orange-500/30",
    },
  },

  users: {
    all: {
      icon: Users,
      iconColor: "text-blue-500 dark:text-blue-400",
      iconBg: "bg-blue-500/15 dark:bg-blue-500/10",
      hover:
        "group-hover:bg-blue-500 group-hover:text-white dark:group-hover:bg-blue-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-blue-500/30",
    },
    online: {
      icon: UserRound,
      iconColor: "text-emerald-500 dark:text-emerald-400",
      iconBg: "bg-emerald-500/15 dark:bg-emerald-500/10",
      hover:
        "group-hover:bg-emerald-500 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-emerald-500/30",
      showOnlineIndicator: true,
    },
  },

  products: {
    all: {
      icon: Package,
      iconColor: "text-amber-500 dark:text-amber-400",
      iconBg: "bg-amber-500/15 dark:bg-amber-500/10",
      hover:
        "group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-amber-500/30",
    },
    discounted: {
      icon: BadgePercent,
      iconColor: "text-rose-800 dark:text-rose-400",
      iconBg: "bg-rose-800/15 dark:bg-rose-500/10",
      hover:
        "group-hover:bg-rose-800 group-hover:text-white dark:group-hover:bg-rose-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-rose-800/30",
    },
    outOfStock: {
      icon: PackageX,
      iconColor: "text-red-500 dark:text-red-400",
      iconBg: "bg-red-500/15 dark:bg-red-500/10",
      hover:
        "group-hover:bg-red-500 group-hover:text-white dark:group-hover:bg-red-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-red-500/30",
    },
    inStock: {
      icon: Package,
      iconColor: "text-amber-500 dark:text-amber-400",
      iconBg: "bg-amber-500/15 dark:bg-amber-500/10",
      hover:
        "group-hover:bg-amber-500 group-hover:text-white dark:group-hover:bg-amber-500 dark:group-hover:text-[#1A110F] group-hover:shadow-lg group-hover:shadow-amber-500/30",
    },
  },
};

const DEFAULT_VISUALS: Record<DashboardMetricId, MetricVisual> = {
  revenue: METRIC_OPTION_STYLES.revenue.month,
  orders: METRIC_OPTION_STYLES.orders.current,
  users: METRIC_OPTION_STYLES.users.all,
  products: METRIC_OPTION_STYLES.products.all,
};

function getMetricVisual(
  metricId: DashboardMetricId,
  optionValue: string
): MetricVisual {
  switch (metricId) {
    case "revenue":
      return (
        METRIC_OPTION_STYLES.revenue[
          optionValue as keyof typeof METRIC_OPTION_STYLES.revenue
        ] ?? DEFAULT_VISUALS.revenue
      );

    case "orders":
      return (
        METRIC_OPTION_STYLES.orders[
          optionValue as keyof typeof METRIC_OPTION_STYLES.orders
        ] ?? DEFAULT_VISUALS.orders
      );

    case "users":
      return (
        METRIC_OPTION_STYLES.users[
          optionValue as keyof typeof METRIC_OPTION_STYLES.users
        ] ?? DEFAULT_VISUALS.users
      );

    case "products":
      return (
        METRIC_OPTION_STYLES.products[
          optionValue as keyof typeof METRIC_OPTION_STYLES.products
        ] ?? DEFAULT_VISUALS.products
      );

    default:
      return DEFAULT_VISUALS[metricId];
  }
}

// ==========================================
// Mini Chart Data
// ==========================================

interface MiniChartData {
  values: number[];
  color: string;
}

const ORDER_COLORS: Record<OrderChartStatus, string> = {
  current: "#3988B8",
  delivered: "#10B981",
  cancelled: "#EF4444",
  returned: "#F97316",
  all: "#3B82F6",
};

type ProductChartStatus =
  | "all"
  | "available"
  | "discounted"
  | "unavailable";

const PRODUCT_COLORS: Record<ProductChartStatus, string> = {
  all: "#F4B91E",
  available: "#10B981",
  discounted: "#F97316",
  unavailable: "#EF4444",
};

function getMiniChartData(
  metricId: DashboardMetricId,
  optionValue: string
): MiniChartData {
  switch (metricId) {
    case "revenue": {
      const period =
        optionValue === "year"
          ? "year"
          : optionValue === "total"
            ? "all"
            : optionValue === "month"
              ? "month"
              : "week";

      return {
        values: REVENUE_MOCK_DATA[period].points.map(
          (point) => point.amount
        ),
        color: "#16A36A",
      };
    }

    case "orders": {
      const status = (
        Object.prototype.hasOwnProperty.call(ORDER_COLORS, optionValue)
          ? optionValue
          : "current"
      ) as OrderChartStatus;

      return {
        values: ORDERS_MOCK_DATA.month.points.map((point) =>
          getOrderCount(point, status)
        ),
        color: ORDER_COLORS[status],
      };
    }

    case "users": {
      const metric = optionValue === "online" ? "online" : "registered";

      return {
        values: USERS_MOCK_DATA.month.points.map(
          (point) => point[metric]
        ),
        color: metric === "online" ? "#10B981" : "#8B72CE",
      };
    }

    case "products": {
      const statusMap: Record<string, ProductChartStatus> = {
        all: "all",
        discounted: "discounted",
        outOfStock: "unavailable",
        inStock: "available",
      };

      const status = statusMap[optionValue] ?? "all";

      return {
        values: PRODUCTS_PERIOD_DATA.month.points.map(
          (point) => point.counts[status]
        ),
        color: PRODUCT_COLORS[status],
      };
    }

    default:
      return {
        values: [],
        color: "#B77B4B",
      };
  }
}

// ==========================================
// Mini Sparkline
// ==========================================

interface MiniTrendChartProps {
  values: number[];
  color: string;
}

function MiniTrendChart({
  values,
  color,
}: MiniTrendChartProps) {
  const gradientId = useId().replace(/:/g, "");

  if (values.length < 2) {
    return null;
  }

  const width = 150;
  const height = 64;
  const padding = 5;

  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const range = maxValue - minValue || 1;

  const coordinates = values.map((value, index) => {
    const x =
      padding +
      (index / (values.length - 1)) * (width - padding * 2);

    const y =
      height -
      padding -
      ((value - minValue) / range) * (height - padding * 2);

    return { x, y };
  });

  const linePath = coordinates
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const firstPoint = coordinates[0];
  const lastPoint = coordinates[coordinates.length - 1];

  if (!firstPoint || !lastPoint) {
    return null;
  }

  const areaPath = [
    linePath,
    `L ${lastPoint.x} ${height - padding}`,
    `L ${firstPoint.x} ${height - padding}`,
    "Z",
  ].join(" ");

  // Restart animation whenever chart values change.
  const animationKey = values.join("|");

  return (
    <div className="w-[82px] shrink-0">
      <svg
        key={animationKey}
        viewBox={`0 0 ${width} ${height}`}
        className="block w-full h-auto overflow-visible"
        role="img"
        aria-label="نمودار روند تغییرات"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor={color}
              stopOpacity="0.22"
            />

            <stop
              offset="70%"
              stopColor={color}
              stopOpacity="0.06"
            />

            <stop
              offset="100%"
              stopColor={color}
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Area Animation */}
        <path
          d={areaPath}
          fill={`url(#${gradientId})`}
          opacity="0"
        >
          <animate
            attributeName="opacity"
            from="0"
            to="1"
            dur="0.85s"
            begin="0.15s"
            fill="freeze"
          />
        </path>

        {/* Line Glow Animation */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.08"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="1"
            to="0"
            dur="1.1s"
            fill="freeze"
          />
        </path>

        {/* Main Line Animation */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="1"
            to="0"
            dur="1.1s"
            fill="freeze"
          />
        </path>
      </svg>
    </div>
  );
}

// ==========================================
// Dashboard Stats
// ==========================================

export function DashboardStats() {
  const [filters, setFilters] =
    useState<Record<DashboardMetricId, string>>(INITIAL_FILTERS);

  const handleFilterChange = (
    metricId: DashboardMetricId,
    value: string
  ) => {
    setFilters((previous) => ({
      ...previous,
      [metricId]: value,
    }));
  };

  return (
    <section
      dir="rtl"
      className="w-full text-[#493326] dark:text-[#E9D9C9]"
    >
      {/* Dashboard Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-1 h-8 rounded-full bg-[#B77B4B] dark:bg-[#C18A5C]" />

            <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#493326] dark:text-[#F0E2D3]">
              آمار کلی سایت
            </h1>
          </div>

          <p className="pr-4 text-sm text-[#9A806B] dark:text-[#B49A84]">
            نمای کلی عملکرد و وضعیت فروشگاه نئو کافه
          </p>
        </div>

        {/* Analytics Page Button */}
        <Link
          href="/admin/analytics"
          className="
            group inline-flex items-center justify-center gap-2
            h-10 px-4 rounded-xl
            border border-[#E8D8C8] dark:border-[#50382A]
            bg-[#F9F3EC] dark:bg-[#321F15]
            text-[#76563F] dark:text-[#E0C7AE]
            text-sm font-bold
            hover:bg-[#B77B4B] hover:text-white
            hover:border-[#B77B4B]
            dark:hover:bg-[#C18A5C] dark:hover:text-[#1A110F]
            dark:hover:border-[#C18A5C]
            transition-all duration-200
            cursor-pointer shrink-0
          "
        >
          <ChartNoAxesCombined size={18} />

          <span>مشاهده آمار کلی سایت</span>

          <ArrowLeft
            size={16}
            className="
              transition-transform duration-300 ease-out
              group-hover:-translate-x-1
            "
          />
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
        {DASHBOARD_METRICS.map((metric) => {
          const selectedOption =
            metric.options.find(
              (option) => option.value === filters[metric.id]
            ) ??
            metric.options[0] ??
            FALLBACK_OPTION;

          const visual = getMetricVisual(
            metric.id,
            filters[metric.id]
          );

          const chartData = getMiniChartData(
            metric.id,
            filters[metric.id]
          );

          const Icon = visual.icon;
          const isRevenue = metric.id === "revenue";

          return (
            <article
              key={metric.id}
              className="
                group relative min-w-0 overflow-hidden rounded-2xl
                border border-[#E8D8C8] dark:border-[#493326]
                bg-[#FFFCF8] dark:bg-[#24150F]
                p-5
                shadow-[0_3px_14px_rgba(104,67,39,0.045)]
                hover:shadow-[0_9px_28px_rgba(104,67,39,0.10)]
                dark:shadow-[0_3px_16px_rgba(0,0,0,0.12)]
                dark:hover:shadow-[0_10px_30px_rgba(0,0,0,0.25)]
                transition-all duration-300
              "
            >
              {/* Top Accent */}
              <div className="absolute top-0 right-0 h-[3px] w-1/3 bg-[#B77B4B] dark:bg-[#C18A5C] group-hover:w-full transition-[width] duration-500 ease-out" />

              {/* Card Header + Filter */}
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3 min-w-0">
                <div className="flex items-center gap-2.5 shrink-0">
                  <div
                    className={`
                      relative w-11 h-11 shrink-0 rounded-xl
                      flex items-center justify-center
                      ${visual.iconBg}
                      ${visual.hover}
                      transition-all duration-300
                      group-hover:scale-105
                    `}
                  >
                    <Icon
                      className={`w-[21px] h-[21px] ${visual.iconColor} group-hover:text-white dark:group-hover:text-[#1A110F] transition-colors duration-300`}
                      strokeWidth={2}
                    />

                    {visual.showOnlineIndicator && (
                      <span className="absolute -top-0.5 -right-0.5 z-10 flex w-3 h-3 items-center justify-center">
                        <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-500 opacity-40 animate-ping" />

                        <span className="relative z-10 inline-flex w-1.5 h-1.5 rounded-full bg-emerald-500 ring-2 ring-[#FFFCF8] dark:ring-[#24150F]" />
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-extrabold text-[#60452F] dark:text-[#EAD8C5] whitespace-nowrap">
                    {metric.label}
                  </h3>
                </div>

                {/* Filter Combo Box */}
                <div className="relative w-[92px] shrink-0">
                  <select
                    id={`dashboard-filter-${metric.id}`}
                    aria-label={`فیلتر ${metric.label}`}
                    value={filters[metric.id]}
                    onChange={(event) =>
                      handleFilterChange(metric.id, event.target.value)
                    }
                    className="
                      w-full h-9 appearance-none rounded-lg
                      border border-[#E8D8C8] dark:border-[#50382A]
                      bg-[#F9F3EC] dark:bg-[#321F15]
                      pr-2 pl-6
                      text-[11px] font-semibold
                      text-[#76563F] dark:text-[#E0C7AE]
                      [&>option]:bg-[#F9F3EC]
                      [&>option]:text-[#76563F]
                      dark:[&>option]:bg-[#321F15]
                      dark:[&>option]:text-[#E0C7AE]
                      outline-none
                      hover:border-[#C69A70] dark:hover:border-[#8F6546]
                      focus:border-[#B77B4B] dark:focus:border-[#C18A5C]
                      focus:ring-2 focus:ring-[#B77B4B]/10
                      transition-all cursor-pointer
                    "
                  >
                    {metric.options.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="
                          bg-[#F9F3EC] text-[#76563F]
                          dark:bg-[#321F15] dark:text-[#E0C7AE]
                        "
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <ChevronDown className="absolute left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#A68A70] dark:text-[#B99A7C] pointer-events-none" />
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#EEE3D8] dark:bg-[#493326] my-5" />

              {/* Main Value + Mini Chart */}
              <div className="grid grid-cols-[minmax(0,1fr)_82px] items-center gap-3 min-w-0 min-h-[100px]">
                {/* Main Value */}
                <div className="min-w-0 text-right">
                  <p className="text-[11px] font-medium text-[#A48C76] dark:text-[#A98D75] mb-2">
                    {selectedOption.label || metric.label}
                  </p>

                  <span
                    className={`
                      block w-full font-extrabold tracking-tight
                      text-[#493326] dark:text-[#F1E2D1]
                      tabular-nums leading-relaxed
                      ${
                        isRevenue
                          ? "text-[14px] whitespace-normal break-all"
                          : "text-[clamp(17px,1.65vw,25px)] whitespace-nowrap"
                      }
                    `}
                  >
                    {selectedOption.result}
                  </span>

                  <p className="mt-2 text-[11px] text-[#A48C76] dark:text-[#A98D75]">
                    {selectedOption.description}
                  </p>
                </div>

                {/* Mini Trend - Fixed Left Column */}
                <div className="w-[82px] flex items-center justify-center">
                  <MiniTrendChart
                    values={chartData.values}
                    color={chartData.color}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
