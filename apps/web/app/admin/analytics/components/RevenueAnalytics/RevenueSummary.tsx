
"use client";

import { useEffect, useState } from "react";

import { Activity, Crown, Wallet } from "lucide-react";

import type { RevenuePoint } from "../../data/revenueMockData";

const formatCurrency = (value: number) =>
  `${new Intl.NumberFormat("fa-IR").format(Math.round(value))} تومان`;

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 1,
  }).format(value);

interface Props {
  total: number;
  peak: RevenuePoint;
  average: number;
  pointCount: number;
}

type CardColor = "emerald" | "amber" | "blue";

interface ColorStyle {
  card: string;
  border: string;
  icon: string;
  accent: string;
  glow: string;
}

export default function RevenueSummary({
  total,
  peak,
  average,
  pointCount,
}: Props) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const cards = [
    {
      title: "مجموع درآمد",
      value: formatCurrency(total),
      caption: "مجموع درآمد در بازه انتخاب‌شده",
      icon: Wallet,
      color: "emerald",
    },
    {
      title: "بیشترین درآمد",
      value: formatCurrency(peak.amount),
      caption: peak.date,
      icon: Crown,
      color: "amber",
    },
    {
      title: "میانگین درآمد",
      value: formatCurrency(average),
      caption: `بر اساس ${formatNumber(pointCount)} نقطه اطلاعاتی`,
      icon: Activity,
      color: "blue",
    },
  ] as const;

  const colorClasses: Record<CardColor, ColorStyle> = {
    emerald: {
      card: "bg-[#F1FAF4] dark:bg-[#19291F]",
      border: "border-[#CDE9D6] dark:border-[#31523D]",
      icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400",
      accent: "bg-emerald-500",
      glow: "bg-emerald-500",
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
        const colors = colorClasses[card.color];
        const animationDelay = index * 100;

        return (
          <article
            key={card.title}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible
                ? "translateY(0)"
                : "translateY(12px)",
              transitionProperty: "opacity, transform",
              transitionDuration: "550ms",
              transitionTimingFunction:
                "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${animationDelay}ms`,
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
            {/* Top Accent */}
            <div
              className={`absolute right-0 top-0 h-[3px] w-16 rounded-bl-full ${colors.accent}`}
            />

            {/* Background Glow */}
            <div
              className={`
                pointer-events-none absolute -left-12 -top-12
                h-28 w-28 rounded-full opacity-[0.07]
                blur-2xl transition-transform duration-500
                group-hover:scale-150
                ${colors.glow}
              `}
            />

            <div className="relative">
              {/* Title and Icon */}
              <div className="flex items-center gap-2.5">
                <div
                  className={`
                    flex h-9 w-9 shrink-0 items-center justify-center
                    rounded-lg ${colors.icon}
                  `}
                >
                  <Icon size={17} strokeWidth={2.2} />
                </div>

                <span className="text-[13px] font-bold text-[#604C39] dark:text-[#D7C2AC]">
                  {card.title}
                </span>
              </div>

              {/* Value */}
              <p className="mt-3 break-words text-[20px] font-black leading-tight tracking-tight text-[#3D3025] dark:text-[#F4E7D8]">
                {card.value}
              </p>

              {/* Caption */}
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
