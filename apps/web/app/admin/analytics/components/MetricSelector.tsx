
"use client";

import {
  CircleDollarSign,
  ShoppingBag,
  Users,
  Package,
} from "lucide-react";

import { METRICS } from "../constants";
import type { MetricId } from "../types";

interface MetricSelectorProps {
  selectedMetric: MetricId;
  onMetricChange: (metric: MetricId) => void;
}

const METRIC_STYLES = {
  revenue: {
    color: "#00B982",
    lightIconBg: "#00C58A",
    lightIconColor: "#FFFFFF",
    darkIconColor: "#063D2D",
    lightGlow: "0 5px 20px rgba(0,185,130,0.12)",
    darkGlow: "0 0 22px rgba(0,197,138,0.30)",
  },
  orders: {
    color: "#3188F5",
    lightIconBg: "#3B91FF",
    lightIconColor: "#FFFFFF",
    darkIconColor: "#071F3D",
    lightGlow: "0 5px 20px rgba(59,145,255,0.12)",
    darkGlow: "0 0 22px rgba(59,145,255,0.30)",
  },
  users: {
    color: "#A45BEF",
    lightIconBg: "#A45BEF",
    lightIconColor: "#FFFFFF",
    darkIconColor: "#2B1045",
    lightGlow: "0 5px 20px rgba(164,91,239,0.12)",
    darkGlow: "0 0 22px rgba(180,106,255,0.30)",
  },
  products: {
    color: "#EBAE19",
    lightIconBg: "#F5B91F",
    lightIconColor: "#422A00",
    darkIconColor: "#422A00",
    lightGlow: "0 5px 20px rgba(255,193,46,0.14)",
    darkGlow: "0 0 22px rgba(255,193,46,0.30)",
  },
};

const icons = {
  revenue: CircleDollarSign,
  orders: ShoppingBag,
  users: Users,
  products: Package,
};

export default function MetricSelector({
  selectedMetric,
  onMetricChange,
}: MetricSelectorProps) {
  return (
    <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {METRICS.map((metric) => {
        const Icon = icons[metric.id];
        const isActive = selectedMetric === metric.id;
        const style = METRIC_STYLES[metric.id];

        return (
          <button
            key={metric.id}
            type="button"
            onClick={() => onMetricChange(metric.id)}
            aria-pressed={isActive}
            className={`
              group relative min-w-0 overflow-hidden rounded-2xl
              border p-5 text-right cursor-pointer
              bg-[#FFFCF8] dark:bg-[#24150F]
              transition-all duration-200 ease-out

              ${
                isActive
                  ? `
                    -translate-y-0.5
                    shadow-[0_5px_20px_rgba(35,30,25,0.07)]
                    dark:shadow-black/20
                  `
                  : `
                    hover:-translate-y-0.5
                    hover:shadow-[0_5px_16px_rgba(35,30,25,0.05)]
                    dark:hover:shadow-black/20
                  `
              }

              border-[#E8D8C8] dark:border-[#493326]
              hover:border-[#D5BFA9]
              dark:hover:border-[#725039]

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#FCF9F5]
              focus-visible:ring-[#C18A5C]
              dark:focus-visible:ring-offset-[#1A0F0C]
            `}
            style={{
              borderColor: isActive ? style.color : undefined,
            }}
          >
            {/* Light theme selected overlay */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl dark:hidden"
              style={{
                backgroundColor: style.color,
                opacity: isActive ? 0.09 : 0,
                transition: "opacity 200ms ease-out",
              }}
            />

            {/* Dark theme selected overlay */}
            <div
              className="pointer-events-none absolute inset-0 hidden rounded-2xl dark:block"
              style={{
                backgroundColor: style.color,
                opacity: isActive ? 0.17 : 0,
                transition: "opacity 200ms ease-out",
              }}
            />

            {/* Top accent */}
            <div
              className="absolute right-0 top-0 z-20 h-[3px] transition-all duration-300"
              style={{
                width: isActive ? "100%" : "32%",
                backgroundColor: style.color,
                opacity: isActive ? 1 : 0.65,
              }}
            />

            {/* Icon */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div
                className="
                  flex h-12 w-12 shrink-0 items-center justify-center
                  rounded-xl transition-all duration-200
                  group-hover:scale-105
                "
                style={{
                  backgroundColor: style.lightIconBg,
                  color: style.lightIconColor,
                  boxShadow: isActive ? style.lightGlow : "none",
                }}
              >
                <span className="dark:hidden">
                  <Icon size={23} strokeWidth={2.2} />
                </span>

                <span
                  className="hidden dark:block"
                  style={{ color: style.darkIconColor }}
                >
                  <Icon size={23} strokeWidth={2.2} />
                </span>
              </div>
            </div>

            {/* Metric information */}
            <div className="relative z-10 mt-4">
              <p className="text-sm font-bold text-[#60452F] dark:text-[#EAD8C5]">
                {metric.title}
              </p>

              <p className="mt-2 text-2xl font-extrabold tracking-tight tabular-nums text-[#493326] dark:text-[#F1E2D1]">
                {metric.value}
              </p>

              <p className="mt-2 text-[11px] text-[#A48C76] dark:text-[#A98D75]">
                {metric.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
