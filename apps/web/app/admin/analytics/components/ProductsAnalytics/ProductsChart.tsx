
"use client";

import { useMemo, useState } from "react";
import { MousePointer2 } from "lucide-react";

import { PRODUCT_STATUS_STYLES } from "../../data/productsMockData";

import type {
  ProductPoint,
  ProductStatus,
} from "../../data/productsMockData";

interface Props {
  points: ProductPoint[];
  status: ProductStatus;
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
const ALL_PRODUCTS_COLOR = "#F4B91E";

export default function ProductsChart({
  points,
  status,
  selectedIndex,
  onSelect,
}: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const style = PRODUCT_STATUS_STYLES[status];

  // رنگ اختصاصی کل محصولات
  const statusColor =
    status === "all" ? ALL_PRODUCTS_COLOR : style.color;

  const chartPoints = useMemo(() => {
    if (!points.length) return [];

    const values = points.map(
      (point) => point.counts[status] ?? 0
    );

    const max = Math.max(...values, 1);
    const min = 0;
    const range = max - min || 1;

    const drawableWidth = WIDTH - PADDING.left - PADDING.right;
    const drawableHeight = HEIGHT - PADDING.top - PADDING.bottom;

    return points.map((point, index) => {
      const value = point.counts[status] ?? 0;

      return {
        ...point,
        value,
        x:
          points.length === 1
            ? WIDTH / 2
            : PADDING.left +
              (index / (points.length - 1)) * drawableWidth,
        y:
          PADDING.top +
          drawableHeight -
          ((value - min) / range) * drawableHeight,
      };
    });
  }, [points, status]);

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

  const labelInterval = Math.max(
    1,
    Math.ceil(chartPoints.length / 7)
  );

  const animationKey = `${status}-${points
    .map((point) => `${point.date}-${point.counts[status]}`)
    .join("|")}`;

  return (
    <div className="border-b border-[#E8D8C3] bg-[#FFF9F2] px-3 pb-2 pt-5 dark:border-[#493023] dark:bg-[#21150F] sm:px-6 sm:pt-7">
      {/* Chart Information Count */}
      <div className="mb-2 flex justify-start" dir="ltr">
        <div
          className={`
            flex w-fit items-center gap-2 rounded-lg
            px-3 py-1.5
            ${
              status === "all"
                ? "border border-[#F4B91E]/35 bg-[#FFF3CC] dark:border-[#F4B91E]/30 dark:bg-[#3A2D18]"
                : ""
            }
          `}
          style={
            status !== "all"
              ? {
                  backgroundColor: style.background,
                  border: `1px solid ${statusColor}30`,
                }
              : undefined
          }
          dir="rtl"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: statusColor,
              boxShadow: `0 0 8px ${statusColor}80`,
            }}
          />

          <span
            className="text-[10px] font-bold"
            style={{ color: statusColor }}
          >
            {numberFormatter.format(points.length)} نقطه اطلاعاتی
          </span>
        </div>
      </div>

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
                id={`products-area-gradient-${status}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={statusColor}
                  stopOpacity="0.23"
                />

                <stop
                  offset="70%"
                  stopColor={statusColor}
                  stopOpacity="0.06"
                />

                <stop
                  offset="100%"
                  stopColor={statusColor}
                  stopOpacity="0"
                />
              </linearGradient>

              <filter
                id={`products-point-glow-${status}`}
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

            {/* Horizontal Grid Lines */}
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

            {/* Area Animation */}
            {areaPath && (
              <path
                d={areaPath}
                fill={`url(#products-area-gradient-${status})`}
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

            {/* Line Animation */}
            {linePath && (
              <>
                <path
                  d={linePath}
                  fill="none"
                  stroke={statusColor}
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
                  stroke={statusColor}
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

            {/* Interactive Chart Points */}
            {chartPoints.map((point, index) => {
              const isPeak = index === peakIndex;
              const isSelected = index === selectedIndex;
              const isHovered = index === hoveredIndex;
              const isActive = isSelected || isHovered;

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
                  aria-label={`${point.date}: ${numberFormatter.format(point.value)} محصول`}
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
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="18"
                    fill="transparent"
                  />

                  {isSelected && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="14"
                      fill={statusColor}
                      opacity="0.13"
                    />
                  )}

                  {isPeak && !isSelected && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="12"
                      fill={PEAK_COLOR}
                      opacity="0.18"
                    />
                  )}

                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="0"
                    fill={isPeak ? PEAK_COLOR : statusColor}
                    stroke="white"
                    strokeWidth={isActive ? 3 : 2}
                    filter={
                      isActive
                        ? `url(#products-point-glow-${status})`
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

            {/* Tooltip */}
            {activePoint && (
              <g pointerEvents="none">
                <line
                  x1={activePoint.x}
                  y1={
                    tooltipPlacement === "top"
                      ? activePoint.y - 8
                      : activePoint.y + 8
                  }
                  x2={activePoint.x}
                  y2={
                    tooltipPlacement === "top"
                      ? tooltipY + TOOLTIP_HEIGHT
                      : tooltipY
                  }
                  stroke="#8B654B"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                  opacity="0.7"
                />

                <rect
                  x={tooltipX - TOOLTIP_WIDTH / 2}
                  y={tooltipY}
                  width={TOOLTIP_WIDTH}
                  height={TOOLTIP_HEIGHT}
                  rx="15"
                  fill="#382419"
                  stroke="#634632"
                  strokeWidth="1.2"
                />

                <text
                  x={tooltipX}
                  y={tooltipY + 25}
                  textAnchor="middle"
                  fill="#D6BFA6"
                  fontSize="13"
                  fontWeight="500"
                >
                  {activePoint.date}
                </text>

                <text
                  x={tooltipX}
                  y={tooltipY + 51}
                  textAnchor="middle"
                  fill="#FFF2E2"
                  fontSize="15"
                  fontWeight="800"
                >
                  {numberFormatter.format(activePoint.value)} محصول
                </text>
              </g>
            )}

            {/* X Axis Labels */}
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
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8D8C3] py-4 dark:border-[#493023]">
        <div className="flex items-center gap-2 text-[11px] text-[#929A94] dark:text-[#A99788]">
          <MousePointer2 size={14} />
          برای مشاهده جزئیات روی نقاط نمودار کلیک کنید
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] text-[#929A94] dark:text-[#A99788]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: statusColor }}
            />
            {style.label}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-[#929A94] dark:text-[#A99788]">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            بیشترین مقدار
          </div>
        </div>
      </div>
    </div>
  );
}
