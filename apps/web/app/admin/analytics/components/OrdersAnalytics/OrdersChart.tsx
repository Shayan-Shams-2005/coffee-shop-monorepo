
"use client";

import { useMemo, useState } from "react";

import {
  ORDER_STATUS_STYLES,
} from "../../data/ordersMockData";

import type {
  OrderPoint,
  OrderStatus,
} from "../../data/ordersMockData";

interface Props {
  points: OrderPoint[];
  status: OrderStatus;
}

const WIDTH = 1000;
const HEIGHT = 350;

const PADDING = {
  top: 35,
  right: 35,
  bottom: 55,
  left: 35,
};

const numberFormatter = new Intl.NumberFormat("fa-IR");

export default function OrdersChart({
  points,
  status,
}: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const style = ORDER_STATUS_STYLES[status];

  const chartPoints = useMemo(() => {
    const values = points.map((point) => point.counts[status]);

    if (!values.length) return [];

    const maxValue = Math.max(...values, 1);
    const chartWidth = WIDTH - PADDING.left - PADDING.right;
    const chartHeight = HEIGHT - PADDING.top - PADDING.bottom;

    return points.map((point, index) => ({
      ...point,
      value: point.counts[status],
      x:
        PADDING.left +
        (points.length === 1
          ? chartWidth / 2
          : (chartWidth / (points.length - 1)) * index),
      y:
        PADDING.top +
        chartHeight -
        (point.counts[status] / (maxValue * 1.15)) * chartHeight,
    }));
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

  const activeIndex = hoveredIndex ?? selectedIndex;
  const activePoint =
    activeIndex !== null
      ? chartPoints[activeIndex]
      : undefined;

  const chartHeight = HEIGHT - PADDING.top - PADDING.bottom;

  const gridValues = Array.from(
    { length: 5 },
    (_, index) => index
  );

  return (
    <div className="relative w-full">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#493326] dark:text-[#F1E2D1]">
            نمودار روند سفارشات
          </h3>

          <p className="mt-1 text-[11px] text-[#A48C76] dark:text-[#A98D75]">
            تغییرات تعداد سفارشات در بازه انتخاب‌شده
          </p>
        </div>

        <div
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold"
          style={{
            color: style.color,
            backgroundColor: style.background,
          }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: style.color }}
          />
          {style.label}
        </div>
      </div>

      {chartPoints.length === 0 ? (
        <div className="flex h-[280px] items-center justify-center text-sm text-[#A48C76]">
          اطلاعاتی برای نمایش وجود ندارد
        </div>
      ) : (
        <div className="relative w-full">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label={`نمودار تعداد سفارشات ${style.label}`}
          >
            <defs>
              <linearGradient
                id="orders-chart-gradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={style.color}
                  stopOpacity="0.22"
                />
                <stop
                  offset="100%"
                  stopColor={style.color}
                  stopOpacity="0.01"
                />
              </linearGradient>
            </defs>

            {gridValues.map((line) => {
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

            {areaPath && (
              <path
                d={areaPath}
                fill="url(#orders-chart-gradient)"
              />
            )}

            <path
              d={linePath}
              fill="none"
              stroke={style.color}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {chartPoints.map((point, index) => {
              const isPeak = index === peakIndex;
              const isActive = index === activeIndex;

              return (
                <g key={`${point.date}-${index}`}>
                  {isPeak && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="11"
                      fill={style.color}
                      opacity="0.13"
                    />
                  )}

                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isActive ? 7 : isPeak ? 6 : 4.5}
                    fill={style.color}
                    stroke="#FFFCF8"
                    strokeWidth="2.5"
                    className="dark:[stroke:#24150F] cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() =>
                      setSelectedIndex(
                        selectedIndex === index ? null : index
                      )
                    }
                  />

                  <rect
                    x={point.x - 18}
                    y={HEIGHT - PADDING.bottom + 12}
                    width="36"
                    height="28"
                    fill="transparent"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() =>
                      setSelectedIndex(
                        selectedIndex === index ? null : index
                      )
                    }
                    className="cursor-pointer"
                  />
                </g>
              );
            })}

            {chartPoints.map((point, index) => {
              const shouldShowLabel =
                chartPoints.length <= 12 ||
                index === 0 ||
                index === chartPoints.length - 1 ||
                index % 5 === 0;

              if (!shouldShowLabel) return null;

              return (
                <text
                  key={`label-${index}`}
                  x={point.x}
                  y={HEIGHT - 15}
                  textAnchor="middle"
                  fontSize="12"
                  fill="currentColor"
                  className="text-[#9A8A7B] dark:text-[#A98D75]"
                >
                  {point.label}
                </text>
              );
            })}
          </svg>

          {activePoint && (
            <div
              className="
                pointer-events-none absolute z-20
                -translate-x-1/2 -translate-y-full
                rounded-xl border border-[#E8DED3]
                bg-white px-3 py-2.5 shadow-xl
                dark:border-[#493326] dark:bg-[#2B1B13]
              "
              style={{
                left: `${(activePoint.x / WIDTH) * 100}%`,
                top: `${Math.max(
                  12,
                  (activePoint.y / HEIGHT) * 100 - 3
                )}%`,
                minWidth: "145px",
              }}
            >
              <p className="text-[10px] text-[#9A8A7B] dark:text-[#A98D75]">
                {activePoint.date}
              </p>

              <p
                className="mt-1 text-sm font-black tabular-nums"
                style={{ color: style.color }}
              >
                {numberFormatter.format(activePoint.value)} سفارش
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#A48C76] dark:text-[#A98D75]">
        <span>برای مشاهده جزئیات روی نقاط نمودار کلیک کن</span>

        {chartPoints.length > 0 && (
          <span>
            بیشترین مقدار:{" "}
            <strong style={{ color: style.color }}>
              {numberFormatter.format(
                chartPoints[peakIndex]?.value ?? 0
              )}
            </strong>
          </span>
        )}
      </div>
    </div>
  );
}
