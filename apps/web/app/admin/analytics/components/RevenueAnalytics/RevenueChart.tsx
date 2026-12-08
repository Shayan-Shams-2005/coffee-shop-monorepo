"use client";

import { useMemo, useState } from "react";
import {
  MousePointer2,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

import type { RevenuePoint, RevenuePeriod } from "../../data/revenueMockData";
import { REVENUE_PERIODS } from "../../data/revenueMockData";

const WIDTH = 1000;
const HEIGHT = 350;

const PADDING = {
  top: 35,
  right: 35,
  bottom: 55,
  left: 35,
};

const TOOLTIP_WIDTH = 230;
const TOOLTIP_HEIGHT = 69;
const TOOLTIP_GAP = 16;
const TOOLTIP_EDGE_PADDING = 10;

const formatCurrency = (value: number) =>
  `${new Intl.NumberFormat("fa-IR").format(Math.round(value))} تومان`;

interface Props {
  points: RevenuePoint[];
  peakIndex: number;
  selectedIndex: number;
  onSelect: (index: number) => void;
  period: RevenuePeriod;
  onPeriodChange: (period: RevenuePeriod) => void;
}

export default function RevenueChart({
  points,
  peakIndex,
  selectedIndex,
  onSelect,
  period,
  onPeriodChange,
}: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const chartPoints = useMemo(() => {
    if (!points.length) return [];

    const max = Math.max(...points.map((point) => point.amount), 1);
    const min = Math.min(...points.map((point) => point.amount), 0);
    const range = max - min || max;

    const drawableWidth = WIDTH - PADDING.left - PADDING.right;
    const drawableHeight = HEIGHT - PADDING.top - PADDING.bottom;

    return points.map((point, index) => ({
      ...point,
      x:
        points.length === 1
          ? WIDTH / 2
          : PADDING.left +
            (index / (points.length - 1)) * drawableWidth,
      y:
        PADDING.top +
        drawableHeight -
        ((point.amount - min) / range) * drawableHeight,
    }));
  }, [points]);

  const linePath = chartPoints
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`,
    )
    .join(" ");

  const first = chartPoints[0];
  const last = chartPoints[chartPoints.length - 1];

  const areaPath =
    first && last
      ? `${linePath} L ${last.x} ${HEIGHT - PADDING.bottom} L ${first.x} ${HEIGHT - PADDING.bottom} Z`
      : "";

  const activePoint =
    hoveredIndex !== null ? chartPoints[hoveredIndex] : undefined;

  const tooltipX = activePoint
    ? Math.max(
        TOOLTIP_WIDTH / 2 + TOOLTIP_EDGE_PADDING,
        Math.min(
          activePoint.x,
          WIDTH - TOOLTIP_WIDTH / 2 - TOOLTIP_EDGE_PADDING,
        ),
      )
    : 0;

  const tooltipPlacement = activePoint
    ? activePoint.y - TOOLTIP_HEIGHT - TOOLTIP_GAP >= PADDING.top
      ? "top"
      : activePoint.y + TOOLTIP_HEIGHT + TOOLTIP_GAP <=
          HEIGHT - PADDING.bottom
        ? "bottom"
        : "top"
    : "top";

  const tooltipY = activePoint
    ? tooltipPlacement === "top"
      ? activePoint.y - TOOLTIP_HEIGHT - TOOLTIP_GAP
      : activePoint.y + TOOLTIP_GAP
    : 0;

  const labelInterval = Math.max(1, Math.ceil(points.length / 7));

  return (
    <div className="border-b border-[#E8D8C3] bg-[#FFF9F2] px-3 pb-2 pt-5 dark:border-[#493023] dark:bg-[#21150F] sm:px-6 sm:pt-7">
      {/* Period Selector */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-[11px] font-bold text-[#92765D] dark:text-[#B99C82]">
          بازه نمودار
        </span>

        <div className="relative w-40">
          <CalendarDays
            size={14}
            className="pointer-events-none absolute right-3 top-1/2 z-10 -translate-y-1/2 text-[#8B6042] dark:text-[#D0A77F]"
          />

          <select
            value={period}
            onChange={(event) =>
              onPeriodChange(event.target.value as RevenuePeriod)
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
            {REVENUE_PERIODS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={13}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#99918A]"
          />
        </div>
      </div>

      {chartPoints.length > 0 ? (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto min-w-[620px] w-full overflow-visible"
            role="group"
            aria-label="نمودار تعاملی درآمد"
          >
            <defs>
              <linearGradient
                id="revenue-area-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#16A36A" stopOpacity="0.23" />
                <stop offset="70%" stopColor="#16A36A" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#16A36A" stopOpacity="0" />
              </linearGradient>

              <filter
                id="revenue-point-glow"
                x="-100%"
                y="-100%"
                width="300%"
                height="300%"
              >
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {[0, 1, 2, 3, 4].map((line) => {
              const y =
                PADDING.top +
                ((HEIGHT - PADDING.top - PADDING.bottom) / 4) * line;

              return (
                <line
                  key={line}
                  x1={PADDING.left}
                  y1={y}
                  x2={WIDTH - PADDING.right}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.25"
                  strokeDasharray="4 7"
                  className="dark:[stroke-opacity:0.16]"
                />
              );
            })}

            {areaPath && (
              <path d={areaPath} fill="url(#revenue-area-gradient)" opacity="0">
                <animate attributeName="opacity" from="0" to="1" dur="0.85s" begin="0.15s" fill="freeze" />
              </path>
            )}

            {linePath && (
              <>
                <path
                  d={linePath}
                  fill="none"
                  stroke="#16A36A"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.06"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                >
                  <animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.1s" fill="freeze" />
                </path>

                <path
                  d={linePath}
                  fill="none"
                  stroke="#16A36A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                >
                  <animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.1s" fill="freeze" />
                </path>
              </>
            )}

            {chartPoints.map((point, index) => {
              const isPeak = index === peakIndex;
              const isSelected = index === selectedIndex;
              const isHovered = index === hoveredIndex;

              const pointRadius =
                isSelected || isHovered ? 7 : isPeak ? 6.5 : 4;

              const delay =
                0.35 +
                (index / Math.max(chartPoints.length - 1, 1)) * 0.65;

              return (
                <g
                  key={`${point.date}-${index}`}
                  className="cursor-pointer outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`${point.date}: ${formatCurrency(point.amount)}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelect(index);
                    }
                  }}
                >
                  <circle cx={point.x} cy={point.y} r="18" fill="transparent" />

                  {isSelected && (
                    <circle cx={point.x} cy={point.y} r="14" fill="#16A36A" opacity="0.13" />
                  )}

                  {isPeak && !isSelected && (
                    <circle cx={point.x} cy={point.y} r="12" fill="#F0A83D" opacity="0.18" />
                  )}

                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="0"
                    fill={isPeak ? "#E9A23B" : "#16A36A"}
                    stroke="white"
                    strokeWidth={isSelected || isHovered ? 3 : 2}
                    filter={isSelected || isHovered ? "url(#revenue-point-glow)" : undefined}
                    className="transition-all duration-200"
                  >
                    <animate
                      attributeName="r"
                      from="0"
                      to={pointRadius}
                      begin={`${delay}s`}
                      dur="0.35s"
                      fill="freeze"
                    />
                  </circle>
                </g>
              );
            })}

            {activePoint && (
              <g pointerEvents="none">
                <line
                  x1={activePoint.x}
                  y1={tooltipPlacement === "top" ? activePoint.y - 8 : activePoint.y + 8}
                  x2={activePoint.x}
                  y2={tooltipPlacement === "top" ? tooltipY + TOOLTIP_HEIGHT : tooltipY}
                  stroke="#16A36A"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                  opacity="0.7"
                />

                <rect
                  x={tooltipX - TOOLTIP_WIDTH / 2}
                  y={tooltipY}
                  width={TOOLTIP_WIDTH}
                  height={TOOLTIP_HEIGHT}
                  rx="13"
                  fill="#173D2C"
                  stroke="#2DAE73"
                  strokeWidth="1"
                />

                <text x={tooltipX} y={tooltipY + 23} textAnchor="middle" fill="#BCEBD2" fontSize="12">
                  {activePoint.date}
                </text>

                <text x={tooltipX} y={tooltipY + 49} textAnchor="middle" fill="white" fontSize="14" fontWeight="700">
                  {formatCurrency(activePoint.amount)}
                </text>
              </g>
            )}

            {chartPoints.map((point, index) => {
              const showLabel =
                points.length <= 8 ||
                index % labelInterval === 0 ||
                index === points.length - 1;

              if (!showLabel) return null;

              return (
                <text
                  key={`label-${index}`}
                  x={point.x}
                  y={HEIGHT - 17}
                  textAnchor="middle"
                  fill="currentColor"
                  fillOpacity="0.55"
                  fontSize="13"
                >
                  {point.label}
                </text>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="flex min-h-64 items-center justify-center text-sm text-[#99918A]">
          داده‌ای برای نمایش وجود ندارد.
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8D8C3] py-4 dark:border-[#493023]">
        <div className="flex items-center gap-2 text-[11px] text-[#929A94] dark:text-[#A99788]">
          <MousePointer2 size={14} />
          برای مشاهده جزئیات روی نقاط نمودار کلیک کنید
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] text-[#929A94]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            درآمد
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-[#929A94]">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            بیشترین درآمد
          </div>
        </div>
      </div>
    </div>
  );
}