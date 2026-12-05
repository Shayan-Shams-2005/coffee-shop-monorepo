
import { useMemo } from "react";
import {
  Activity,
  CalendarDays,
  ChevronDown,
  TrendingUp,
} from "lucide-react";

import { CHART_LABELS, METRIC_DETAILS, PERIODS } from "../constants";
import type { MetricData, PeriodId } from "../types";

interface Props {
  metric: MetricData;
  period: PeriodId;
  onPeriodChange: (period: PeriodId) => void;
}

export default function MetricChart({
  metric,
  period,
  onPeriodChange,
}: Props) {
  const values = metric.values[period];
  const labels = CHART_LABELS[period];
  const details = METRIC_DETAILS[metric.id];

  const isBar = metric.id === "products";

  const points = useMemo(() => {
    const max = Math.max(...values, 1) * 1.2;
    const width = 760;
    const height = 260;
    const left = 20;
    const right = 20;
    const top = 20;
    const bottom = 20;

    return values.map((value, index) => ({
      x:
        left +
        (index / Math.max(values.length - 1, 1)) *
          (width - left - right),
      y:
        top +
        (height - top - bottom) -
        (value / max) * (height - top - bottom),
      value,
    }));
  }, [values]);

  const linePath = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const first = points[0];
  const last = points[points.length - 1];

  const areaPath =
    first && last
      ? `${linePath} L ${last.x} 240 L ${first.x} 240 Z`
      : "";

  const Icon = metric.icon;

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#EAE5DF] bg-white shadow-[0_8px_35px_rgba(35,30,25,0.045)] dark:border-[#493326] dark:bg-[#241811] dark:shadow-black/10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#F0ECE7] p-5 dark:border-[#493326] sm:flex-row sm:items-center sm:px-6 sm:py-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              backgroundColor: metric.lightColor,
              color: metric.color,
            }}
          >
            <Icon size={20} />
          </div>

          <div>
            <h2 className="font-extrabold text-[#292D33] dark:text-[#F1E8DF]">
              روند {metric.title}
            </h2>

            <p className="mt-1 text-[11px] text-[#99918A] dark:text-[#AA9A8D]">
              {metric.description}
            </p>
          </div>
        </div>

        {/* Period Filter */}
        <div className="relative w-full sm:w-48">
          <CalendarDays
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8C837B]"
            size={15}
          />

          <select
            value={period}
            onChange={(event) =>
              onPeriodChange(event.target.value as PeriodId)
            }
            aria-label="انتخاب بازه زمانی"
            className="
              h-10 w-full cursor-pointer appearance-none rounded-xl
              border border-[#E7E1DA]
              bg-[#F9F3EC] pr-9 pl-8
              text-xs font-bold text-[#76563F]
              outline-none transition
              hover:border-[#C69A70]
              focus:border-[#B77B4B]
              [&>option]:bg-[#F9F3EC]
              [&>option]:text-[#76563F]
              dark:border-[#50382A]
              dark:bg-[#321F15]
              dark:text-[#E0C7AE]
              dark:[&>option]:bg-[#321F15]
              dark:[&>option]:text-[#E0C7AE]
            "
          >
            {PERIODS.map((item) => (
              <option
                key={item.id}
                value={item.id}
                className="bg-[#F9F3EC] text-[#76563F] dark:bg-[#321F15] dark:text-[#E0C7AE]"
              >
                {item.label}
              </option>
            ))}
          </select>

          <ChevronDown
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#91877D]"
            size={14}
          />
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 px-5 py-5 sm:grid-cols-2 sm:px-6">
        <div>
          <p className="text-xs text-[#918A83]">
            مجموع {metric.title}
          </p>

          <p className="mt-2 text-2xl font-black tracking-tight text-[#292D33] dark:text-[#F1E8DF]">
            {details.total}

            <span className="mr-2 text-[10px] font-medium text-[#99918A]">
              {details.unit}
            </span>
          </p>
        </div>

        <div className="sm:text-left">
          <p className="text-xs text-[#918A83]">
            میانگین عملکرد
          </p>

          <p className="mt-2 text-xl font-extrabold text-[#57524D] dark:text-[#EAD8C5]">
            {details.average}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="px-3 pb-5 sm:px-6">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 760 260"
            preserveAspectRatio="none"
            className="h-[240px] min-w-[560px] w-full overflow-visible"
            role="img"
            aria-label={`نمودار ${metric.title}`}
          >
            <defs>
              <linearGradient
                id={`metric-gradient-${metric.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={metric.color}
                  stopOpacity="0.22"
                />

                <stop
                  offset="100%"
                  stopColor={metric.color}
                  stopOpacity="0.01"
                />
              </linearGradient>
            </defs>

            {/* Grid Lines */}
            {[0, 1, 2, 3, 4].map((line) => (
              <line
                key={line}
                x1="20"
                y1={20 + line * 55}
                x2="740"
                y2={20 + line * 55}
                stroke="currentColor"
                strokeOpacity="0.10"
                strokeDasharray="4 6"
              />
            ))}

            {/* Area Chart */}
            {!isBar && areaPath && (
              <>
                <path
                  d={areaPath}
                  fill={`url(#metric-gradient-${metric.id})`}
                />

                <path
                  d={linePath}
                  fill="none"
                  stroke={metric.color}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            )}

            {/* Bar Chart */}
            {isBar &&
              points.map((point, index) => (
                <rect
                  key={index}
                  x={point.x - (period === "week" ? 22 : 15)}
                  y={point.y}
                  width={period === "week" ? 44 : 30}
                  height={Math.max(240 - point.y, 0)}
                  rx="7"
                  fill={metric.color}
                  opacity="0.88"
                />
              ))}

            {/* Line Chart Points */}
            {!isBar &&
              points.map((point, index) => (
                <circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill={metric.color}
                  stroke="white"
                  strokeWidth="2"
                />
              ))}
          </svg>
        </div>

        {/* Labels */}
        <div
          className="mt-2 grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${labels.length}, minmax(0, 1fr))`,
          }}
        >
          {labels.map((label, index) => (
            <span
              key={`${label}-${index}`}
              className="whitespace-nowrap text-center text-[9px] text-[#99918A] sm:text-[11px]"
            >
              {label}
            </span>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: metric.color }}
          />

          <span className="text-xs font-semibold text-[#77736F] dark:text-[#C1A68D]">
            {metric.title}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-3 border-t border-[#F0ECE7] bg-[#FAF9F7] px-5 py-4 dark:border-[#493326] dark:bg-[#1D1510]">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
          <TrendingUp size={17} />
        </div>

        <div>
          <p className="text-xs font-bold text-[#4C4945] dark:text-[#EAD8C5]">
            {metric.positive ? "روند رشد مثبت" : "نیازمند بررسی"}
          </p>

          <p className="mt-0.5 text-[10px] text-[#99918A]">
            تغییر نسبت به دوره قبل: +{metric.change}
          </p>
        </div>

        <Activity
          className="mr-auto text-[#A69B91] dark:text-[#806B58]"
          size={18}
        />
      </div>
    </section>
  );
}
