
"use client";

import { useMemo, useState } from "react";
import { MousePointer2 } from "lucide-react";

import {
  USER_METRIC_STYLES,
} from "../../data/usersMockData";

import type {
  UserPoint,
  UserMetric,
} from "../../data/usersMockData";

interface Props {
  points: UserPoint[];
  metric: UserMetric;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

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

const numberFormatter = new Intl.NumberFormat("fa-IR");
const PEAK_COLOR = "#E9A23B";

export default function UsersChart({
  points,
  metric,
  selectedIndex,
  onSelect,
}: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const style = USER_METRIC_STYLES[metric];

  const chartPoints = useMemo(() => {
    if (!points.length) return [];

    const maxValue = Math.max(
      ...points.map((point) => point[metric]),
      1
    );

    const chartWidth = WIDTH - PADDING.left - PADDING.right;
    const chartHeight = HEIGHT - PADDING.top - PADDING.bottom;

    return points.map((point, index) => ({
      ...point,
      value: point[metric],
      x:
        points.length === 1
          ? WIDTH / 2
          : PADDING.left +
            (index / (points.length - 1)) * chartWidth,
      y:
        PADDING.top +
        chartHeight -
        (point[metric] / (maxValue * 1.15)) * chartHeight,
    }));
  }, [points, metric]);

  const linePath = chartPoints
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const firstPoint = chartPoints[0];
  const lastPoint = chartPoints[chartPoints.length - 1];

  const areaPath =
    firstPoint && lastPoint
      ? `${linePath} L ${lastPoint.x} ${HEIGHT - PADDING.bottom} L ${firstPoint.x} ${HEIGHT - PADDING.bottom} Z`
      : "";

  const peakIndex = chartPoints.reduce(
    (bestIndex, point, index, array) =>
      point.value > (array[bestIndex]?.value ?? -1)
        ? index
        : bestIndex,
    0
  );

  // Tooltip is visible only while hovering or focusing a point.
  const activePoint =
    hoveredIndex !== null
      ? chartPoints[hoveredIndex]
      : undefined;

  const tooltipX = activePoint
    ? Math.max(
        TOOLTIP_WIDTH / 2 + TOOLTIP_EDGE_PADDING,
        Math.min(
          activePoint.x,
          WIDTH - TOOLTIP_WIDTH / 2 - TOOLTIP_EDGE_PADDING
        )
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

  const chartHeight = HEIGHT - PADDING.top - PADDING.bottom;

  const labelInterval = Math.max(
    1,
    Math.ceil(chartPoints.length / 7)
  );

  const animationKey = `${metric}-${points
    .map((point) => `${point.date}:${point[metric]}`)
    .join("|")}`;

  return (
    <div className="px-3 pb-2 pt-5 sm:px-6 sm:pt-7">
      {chartPoints.length > 0 ? (
        <div className="w-full overflow-x-auto">
          <svg
            key={animationKey}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto min-w-[620px] w-full overflow-visible"
            role="group"
            aria-label={`نمودار تعاملی ${style.label}`}
          >
            <defs>
              <linearGradient
                id={`users-area-gradient-${metric}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={style.color}
                  stopOpacity="0.23"
                />

                <stop
                  offset="70%"
                  stopColor={style.color}
                  stopOpacity="0.06"
                />

                <stop
                  offset="100%"
                  stopColor={style.color}
                  stopOpacity="0"
                />
              </linearGradient>

              <filter
                id={`users-point-glow-${metric}`}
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

            {/* Horizontal dashed grid lines */}
            {[0, 1, 2, 3, 4].map((line) => {
              const y =
                PADDING.top + (chartHeight / 4) * line;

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
                  className="text-[#8D7969] dark:text-[#8D7969] dark:[stroke-opacity:0.16]"
                />
              );
            })}

            {/* Area - Fade In */}
            {areaPath && (
              <path
                d={areaPath}
                fill={`url(#users-area-gradient-${metric})`}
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
            )}

            {/* Line - Draw Animation */}
            {linePath && (
              <>
                <path
                  d={linePath}
                  fill="none"
                  stroke={style.color}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.06"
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

                <path
                  d={linePath}
                  fill="none"
                  stroke={style.color}
                  strokeWidth="3.5"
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
              </>
            )}

            {/* Interactive Points */}
            {chartPoints.map((point, index) => {
              const isPeak = index === peakIndex;
              const isSelected = index === selectedIndex;
              const isActive =
                isSelected || index === hoveredIndex;

              const pointRadius = isActive
                ? 7
                : isPeak
                  ? 6.5
                  : 4;

              const delay =
                0.35 +
                (index / Math.max(chartPoints.length - 1, 1)) * 0.65;

              return (
                <g
                  key={`${point.date}-${index}`}
                  className="cursor-pointer outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`${point.date}: ${numberFormatter.format(point.value)} ${style.label}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      onSelect(index);
                    }
                  }}
                >
                  {/* Invisible hit area */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="18"
                    fill="transparent"
                  />

                  {/* Selected point background */}
                  {isSelected && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="14"
                      fill={style.color}
                      opacity="0.13"
                    />
                  )}

                  {/* Peak point background */}
                  {isPeak && !isSelected && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="12"
                      fill={PEAK_COLOR}
                      opacity="0.18"
                    />
                  )}

                  {/* Animated visible point */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="0"
                    fill={isPeak ? PEAK_COLOR : style.color}
                    stroke="white"
                    strokeWidth={isActive ? 3 : 2}
                    filter={
                      isActive
                        ? `url(#users-point-glow-${metric})`
                        : undefined
                    }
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

            {/* Smart Hover Tooltip */}
            {activePoint && (
              <g pointerEvents="none">
                <line
                  x1={activePoint.x}
                  y1={
                    tooltipPlacement === "top"
                      ? activePoint.y - 9
                      : activePoint.y + 9
                  }
                  x2={activePoint.x}
                  y2={
                    tooltipPlacement === "top"
                      ? tooltipY + TOOLTIP_HEIGHT
                      : tooltipY
                  }
                  stroke={style.color}
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  opacity="0.75"
                />

                <rect
                  x={tooltipX - TOOLTIP_WIDTH / 2}
                  y={tooltipY + 3}
                  width={TOOLTIP_WIDTH}
                  height={TOOLTIP_HEIGHT}
                  rx="13"
                  fill="#000000"
                  opacity="0.14"
                />

                <rect
                  x={tooltipX - TOOLTIP_WIDTH / 2}
                  y={tooltipY}
                  width={TOOLTIP_WIDTH}
                  height={TOOLTIP_HEIGHT}
                  rx="13"
                  fill="#172B46"
                  stroke={style.color}
                  strokeWidth="1.2"
                />

                <text
                  x={tooltipX}
                  y={tooltipY + 24}
                  textAnchor="middle"
                  fill="#B8CBE0"
                  fontSize="12"
                  fontWeight="500"
                >
                  {activePoint.date}
                </text>

                <text
                  x={tooltipX}
                  y={tooltipY + 50}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="15"
                  fontWeight="700"
                >
                  {numberFormatter.format(activePoint.value)}{" "}
                  {metric === "registered" ? "کاربر" : "آنلاین"}
                </text>
              </g>
            )}

            {/* X-axis Labels */}
            {chartPoints.map((point, index) => {
              const showLabel =
                chartPoints.length <= 8 ||
                index % labelInterval === 0 ||
                index === chartPoints.length - 1;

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

      {/* Chart Footer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF0EC] py-4 dark:border-[#38271E]">
        <div className="flex items-center gap-2 text-[11px] text-[#929A94] dark:text-[#A99788]">
          <MousePointer2 size={14} />
          برای مشاهده جزئیات، روی نقاط نمودار کلیک کنید
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] text-[#929A94]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: style.color }}
            />
            {style.label}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-[#929A94]">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            بیشترین مقدار
          </div>
        </div>
      </div>
    </div>
  );
}
