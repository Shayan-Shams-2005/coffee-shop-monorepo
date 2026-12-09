
"use client";

import { useEffect, useState } from "react";

import {
  Activity,
  Crown,
  ShoppingBag,
} from "lucide-react";

import {
  ORDER_STATUS_STYLES,
  ORDER_ALL_STYLE,
  getOrderCount,
} from "../../data/ordersMockData";

import type {
  OrderPoint,
  OrderChartStatus,
} from "../../data/ordersMockData";

interface Props {
  points: OrderPoint[];
  status: OrderChartStatus;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 1,
  }).format(value);

type CardColor = "status" | "amber" | "blue";

interface ColorStyle {
  card: string;
  border: string;
  icon: string;
  accent: string;
  glow: string;
}

export default function OrdersSummary({
  points,
  status,
}: Props) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const style =
    status === "all"
      ? ORDER_ALL_STYLE
      : ORDER_STATUS_STYLES[status];

  const values = points.map((point) =>
    getOrderCount(point, status)
  );

  const total = values.reduce(
    (sum, value) => sum + value,
    0
  );

  const peak = values.length
    ? Math.max(...values)
    : 0;

  const average = values.length
    ? total / values.length
    : 0;

  const cards = [
    {
      title: "مجموع سفارشات",
      value: formatNumber(total),
      caption: "مجموع سفارشات در بازه انتخاب‌شده",
      icon: ShoppingBag,
      color: "status",
    },
    {
      title: "بیشترین سفارش",
      value: formatNumber(peak),
      caption: "بیشترین تعداد در یک نقطه",
      icon: Crown,
      color: "amber",
    },
    {
      title: "میانگین سفارشات",
      value: formatNumber(average),
      caption: `بر اساس ${formatNumber(points.length)} نقطه اطلاعاتی`,
      icon: Activity,
      color: "blue",
    },
  ] as const;

  const colorClasses: Record<CardColor, ColorStyle> = {
    status: {
      card: "bg-[#F1F7FC] dark:bg-[#1B2730]",
      border: "border-[#D4E3F0] dark:border-[#354C5C]",
      icon: "bg-[#DCEFFA] text-[#397DA5] dark:bg-[#3988B8]/20 dark:text-[#8FC7E8]",
      accent: "bg-[#3988B8]",
      glow: "bg-[#3988B8]",
    },
    amber: {
      card: "bg-[#FFF8EB] dark:bg-[#2B2115]",
      border: "border-[#F0DDB8] dark:border-[#594329]",
      icon: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400",
      accent: "bg-amber-500",
      glow: "bg-amber-500",
    },
    blue: {
      card: "bg-[#F1F7FF] dark:bg-[#1B2432]",
      border: "border-[#D4E3F8] dark:border-[#354C6C]",
      icon: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400",
      accent: "bg-blue-500",
      glow: "bg-blue-500",
    },
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const colors = colorClasses[card.color as CardColor];
        const animationDelay = index * 100;
        const isStatusCard = card.color === "status";

        return (
          <article
            key={card.title}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible
                ? "translateY(0)"
                : "translateY(12px)",
              transitionProperty:
                "opacity, transform, background-color, border-color",
              transitionDuration: "550ms",
              transitionTimingFunction:
                "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${animationDelay}ms`,
              ...(isStatusCard
                ? {
                    borderColor: `${style.color}40`,
                    backgroundColor: style.background,
                  }
                : {}),
            }}
            className={`
              group relative overflow-hidden rounded-xl border
              ${colors.border} ${colors.card}
              p-4
              shadow-[0_3px_16px_rgba(70,45,25,0.035)]
              transition-shadow duration-300
              hover:shadow-[0_8px_24px_rgba(70,45,25,0.075)]
              motion-reduce:transition-none
            `}
          >
            <div
              className="absolute right-0 top-0 h-[3px] w-16 rounded-bl-full"
              style={{
                backgroundColor: isStatusCard
                  ? style.color
                  : undefined,
              }}
            >
              {!isStatusCard && (
                <span
                  className={`block h-full w-full ${colors.accent}`}
                />
              )}
            </div>

            <div
              className={`
                pointer-events-none absolute -left-12 -top-12
                h-28 w-28 rounded-full opacity-[0.07]
                blur-2xl transition-transform duration-500
                group-hover:scale-150
                ${colors.glow}
              `}
              style={
                isStatusCard
                  ? { backgroundColor: style.color }
                  : undefined
              }
            />

            <div className="relative">
              <div className="flex items-center gap-2.5">
                <div
                  className={`
                    flex h-9 w-9 shrink-0 items-center justify-center
                    rounded-lg ${colors.icon}
                  `}
                  style={
                    isStatusCard
                      ? {
                          color: style.color,
                          backgroundColor: `${style.color}20`,
                        }
                      : undefined
                  }
                >
                  <Icon size={17} strokeWidth={2.2} />
                </div>

                <span className="text-[13px] font-bold text-[#604C39] dark:text-[#D7C2AC]">
                  {card.title}
                </span>
              </div>

              <p
                className="mt-3 break-words text-[20px] font-black leading-tight tracking-tight text-[#3D3025] dark:text-[#F4E7D8]"
                style={
                  isStatusCard
                    ? { color: style.color }
                    : undefined
                }
              >
                {card.value}
              </p>

              <p className="mt-1.5 text-[10px] font-medium text-[#9A8876] dark:text-[#B39B83]">
                {card.caption}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
