
"use client";

import { useEffect, useState } from "react";

import {
  Activity,
  Crown,
  UsersRound,
} from "lucide-react";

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
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 1,
  }).format(value);

export default function UsersSummary({
  points,
  metric,
}: Props) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const style = USER_METRIC_STYLES[metric];

  const values = points.map((point) => point[metric]);

  const total = values.reduce((sum, value) => sum + value, 0);

  const peak = values.length ? Math.max(...values) : 0;

  const average = values.length ? total / values.length : 0;

  const peakShare = total > 0 ? (peak / total) * 100 : 0;

  const cards = [
    {
      title:
        metric === "registered"
          ? "مجموع ثبت‌نام‌ها"
          : "مجموع مقادیر آنلاین",
      value: formatNumber(total),
      caption: "مجموع در بازه انتخاب‌شده",
      icon: UsersRound,
      color: "status",
      progress: 100,
    },
    {
      title: "بیشترین مقدار",
      value: formatNumber(peak),
      caption: "بیشترین تعداد در یک نقطه",
      icon: Crown,
      color: "amber",
      progress: Math.min(100, peakShare),
    },
    {
      title: "میانگین",
      value: formatNumber(average),
      caption: `بر اساس ${formatNumber(points.length)} نقطه اطلاعاتی`,
      icon: Activity,
      color: "blue",
      progress: 68,
    },
  ] as const;

  const colorClasses = {
    status: {
      border: "border-[#E8E1D9] dark:border-[#493326]",
      icon: "",
      bar: "",
      glow: "",
    },
    amber: {
      border: "border-amber-100 dark:border-amber-900/30",
      icon: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      bar: "from-amber-300 to-amber-500",
      glow: "bg-amber-500",
    },
    blue: {
      border: "border-blue-100 dark:border-blue-900/30",
      icon: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      bar: "from-blue-300 to-blue-500",
      glow: "bg-blue-500",
    },
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const colors = colorClasses[card.color];
        const animationDelay = index * 120;

        const isStatusCard = card.color === "status";

        return (
          <article
            key={card.title}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible
                ? "translateY(0)"
                : "translateY(18px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "650ms",
              transitionTimingFunction:
                "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${animationDelay}ms`,
              ...(isStatusCard
                ? {
                    borderColor: `${style.color}35`,
                  }
                : {}),
            }}
            className={`
              group relative overflow-hidden rounded-2xl border
              bg-white p-5
              shadow-[0_5px_25px_rgba(30,40,30,0.035)]
              transition-all duration-300
              hover:-translate-y-1 hover:shadow-lg
              dark:bg-[#211C17]
              ${colors.border}
            `}
          >
            {/* Background Glow */}
            <div
              className="absolute -left-12 -top-12 h-32 w-32 rounded-full opacity-[0.045] blur-2xl transition-transform duration-500 group-hover:scale-150"
              style={{
                backgroundColor: isStatusCard
                  ? style.color
                  : undefined,
              }}
            >
              {!isStatusCard && (
                <span
                  className={`block h-full w-full rounded-full ${colors.glow}`}
                />
              )}
            </div>

            <div className="relative">
              {/* Title and Icon */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`
                      flex h-10 w-10 items-center justify-center
                      rounded-xl
                      ${colors.icon}
                    `}
                    style={
                      isStatusCard
                        ? {
                            color: style.color,
                            backgroundColor: style.background,
                          }
                        : undefined
                    }
                  >
                    <Icon size={19} />
                  </div>

                  <span className="text-sm font-bold text-[#6D746F] dark:text-[#B5A394]">
                    {card.title}
                  </span>
                </div>
              </div>

              {/* Value */}
              <p className="mt-5 break-words text-[21px] font-black leading-relaxed tracking-tight text-[#26332B] dark:text-[#F1E5D8]">
                {card.value}
              </p>

              {/* Caption */}
              <p className="mt-1 text-[11px] text-[#9A9F9B] dark:text-[#A99788]">
                {card.caption}
              </p>

              {/* Animated Progress Bar */}
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#F0F2EF] dark:bg-[#352B22]">
                <div
                  className={`
                    h-full rounded-full
                    bg-gradient-to-l ${colors.bar}
                  `}
                  style={{
                    width: isVisible ? `${card.progress}%` : "0%",
                    background: isStatusCard
                      ? `linear-gradient(to left, ${style.color}, ${style.lightColor})`
                      : undefined,
                    transition:
                      "width 900ms cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: `${animationDelay + 250}ms`,
                  }}
                />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
