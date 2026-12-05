
import {
  CircleDollarSign,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";

import type { MetricData, PeriodId } from "./types";

export const PERIODS: { id: PeriodId; label: string }[] = [
  { id: "week", label: "۷ روز گذشته" },
  { id: "month", label: "۳۰ روز گذشته" },
  { id: "year", label: "۱۲ ماه گذشته" },
];

export const CHART_LABELS: Record<PeriodId, string[]> = {
  week: ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"],
  month: ["۱", "۴", "۷", "۱۰", "۱۳", "۱۶", "۱۹", "۲۲", "۲۵", "۳۰"],
  year: [
    "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
    "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
  ],
};

export const METRICS: MetricData[] = [
  {
    id: "revenue",
    title: "درآمد",
    description: "مجموع درآمد فروشگاه",
    value: "۱۲۵,۸۰۰,۰۰۰",
    change: "۱۸.۵٪",
    positive: true,
    icon: CircleDollarSign,
    color: "#16A36A",
    lightColor: "rgba(22, 163, 106, 0.11)",
    values: {
      week: [18, 24, 21, 35, 29, 42, 48],
      month: [15, 22, 19, 31, 28, 38, 34, 45, 41, 54],
      year: [22, 30, 27, 38, 34, 46, 42, 55, 49, 62, 58, 76],
    },
  },
  {
    id: "orders",
    title: "سفارشات",
    description: "تعداد سفارش‌های ثبت‌شده",
    value: "۱,۲۸۴",
    change: "۱۲.۸٪",
    positive: true,
    icon: ShoppingBag,
    color: "#5797D5",
    lightColor: "rgba(87, 151, 213, 0.12)",
    values: {
      week: [12, 18, 15, 25, 21, 32, 38],
      month: [10, 15, 13, 22, 19, 27, 24, 32, 29, 40],
      year: [20, 25, 23, 31, 29, 37, 34, 42, 40, 48, 45, 58],
    },
  },
  {
    id: "users",
    title: "کاربران",
    description: "تعداد کاربران ثبت‌نام‌شده",
    value: "۸,۵۴۲",
    change: "۲۴.۳٪",
    positive: true,
    icon: Users,
    color: "#8B72CE",
    lightColor: "rgba(139, 114, 206, 0.12)",
    values: {
      week: [15, 19, 18, 27, 24, 34, 43],
      month: [12, 17, 15, 24, 22, 30, 28, 37, 34, 46],
      year: [18, 24, 22, 31, 28, 38, 35, 45, 42, 54, 51, 67],
    },
  },
  {
    id: "products",
    title: "محصولات",
    description: "تعداد محصولات فروشگاه",
    value: "۳۴۸",
    change: "۸.۲٪",
    positive: true,
    icon: Package,
    color: "#D18B45",
    lightColor: "rgba(209, 139, 69, 0.12)",
    values: {
      week: [10, 13, 12, 18, 17, 22, 25],
      month: [8, 12, 11, 16, 15, 21, 19, 25, 23, 30],
      year: [15, 19, 18, 23, 22, 27, 25, 31, 29, 35, 33, 42],
    },
  },
];

export const METRIC_DETAILS = {
  revenue: {
    unit: "تومان",
    average: "۳۸,۵۰۰,۰۰۰",
    total: "۱۲۵,۸۰۰,۰۰۰",
  },
  orders: {
    unit: "سفارش",
    average: "۴۲",
    total: "۱,۲۸۴",
  },
  users: {
    unit: "کاربر",
    average: "۲۸۶",
    total: "۸,۵۴۲",
  },
  products: {
    unit: "محصول",
    average: "۱۲",
    total: "۳۴۸",
  },
};
