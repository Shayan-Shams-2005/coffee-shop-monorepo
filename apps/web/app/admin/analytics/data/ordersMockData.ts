
export type OrdersPeriod = "week" | "month" | "year" | "all";

export type OrderStatus =
  | "current"
  | "delivered"
  | "cancelled"
  | "returned";

export interface OrderPoint {
  label: string;
  date: string;
  counts: Record<OrderStatus, number>;
}

export interface OrdersPeriodData {
  title: string;
  description: string;
  points: OrderPoint[];
}

export const ORDERS_PERIODS: {
  id: OrdersPeriod;
  label: string;
}[] = [
  { id: "week", label: "۷ روز گذشته" },
  { id: "month", label: "۳۰ روز گذشته" },
  { id: "year", label: "۱ سال گذشته" },
  { id: "all", label: "کل سفارشات" },
];

export const ORDER_STATUSES: {
  id: OrderStatus;
  label: string;
}[] = [
  { id: "current", label: "سفارشات جاری" },
  { id: "delivered", label: "سفارشات تحویل‌شده" },
  { id: "cancelled", label: "سفارشات لغوشده" },
  { id: "returned", label: "سفارشات مرجوعی" },
];

export const ORDER_STATUS_STYLES: Record<
  OrderStatus,
  {
    label: string;
    color: string;
    lightColor: string;
    background: string;
    shadow: string;
  }
> = {
  current: {
    label: "جاری",
    color: "#3988B8",
    lightColor: "#70B5D9",
    background: "rgba(57,136,184,0.12)",
    shadow: "rgba(57,136,184,0.22)",
  },
  delivered: {
    label: "تحویل‌شده",
    color: "#10B981",
    lightColor: "#34D399",
    background: "rgba(16,185,129,0.12)",
    shadow: "rgba(16,185,129,0.22)",
  },
  cancelled: {
    label: "لغوشده",
    color: "#EF4444",
    lightColor: "#F87171",
    background: "rgba(239,68,68,0.12)",
    shadow: "rgba(239,68,68,0.22)",
  },
  returned: {
    label: "مرجوعی",
    color: "#F97316",
    lightColor: "#FB923C",
    background: "rgba(249,115,22,0.12)",
    shadow: "rgba(249,115,22,0.22)",
  },
};

// 7 Days
const weekPoints: OrderPoint[] = [
  {
    label: "۸ آذر",
    date: "۸ آذر ۱۴۰۵",
    counts: { current: 18, delivered: 42, cancelled: 5, returned: 2 },
  },
  {
    label: "۹ آذر",
    date: "۹ آذر ۱۴۰۵",
    counts: { current: 22, delivered: 48, cancelled: 4, returned: 3 },
  },
  {
    label: "۱۰ آذر",
    date: "۱۰ آذر ۱۴۰۵",
    counts: { current: 25, delivered: 56, cancelled: 7, returned: 4 },
  },
  {
    label: "۱۱ آذر",
    date: "۱۱ آذر ۱۴۰۵",
    counts: { current: 20, delivered: 51, cancelled: 3, returned: 2 },
  },
  {
    label: "۱۲ آذر",
    date: "۱۲ آذر ۱۴۰۵",
    counts: { current: 29, delivered: 68, cancelled: 6, returned: 5 },
  },
  {
    label: "۱۳ آذر",
    date: "۱۳ آذر ۱۴۰۵",
    counts: { current: 32, delivered: 74, cancelled: 8, returned: 4 },
  },
  {
    label: "۱۴ آذر",
    date: "۱۴ آذر ۱۴۰۵",
    counts: { current: 27, delivered: 63, cancelled: 5, returned: 3 },
  },
];

// 30 Days
const monthPoints: OrderPoint[] = [
  {
    label: "۱۵ آبان",
    date: "۱۵ آبان ۱۴۰۵",
    counts: { current: 15, delivered: 35, cancelled: 3, returned: 2 },
  },
  {
    label: "۱۶ آبان",
    date: "۱۶ آبان ۱۴۰۵",
    counts: { current: 18, delivered: 42, cancelled: 4, returned: 2 },
  },
  {
    label: "۱۷ آبان",
    date: "۱۷ آبان ۱۴۰۵",
    counts: { current: 16, delivered: 38, cancelled: 3, returned: 2 },
  },
  {
    label: "۱۸ آبان",
    date: "۱۸ آبان ۱۴۰۵",
    counts: { current: 21, delivered: 51, cancelled: 5, returned: 3 },
  },
  {
    label: "۱۹ آبان",
    date: "۱۹ آبان ۱۴۰۵",
    counts: { current: 20, delivered: 47, cancelled: 4, returned: 2 },
  },
  {
    label: "۲۰ آبان",
    date: "۲۰ آبان ۱۴۰۵",
    counts: { current: 23, delivered: 55, cancelled: 5, returned: 3 },
  },
  {
    label: "۲۱ آبان",
    date: "۲۱ آبان ۱۴۰۵",
    counts: { current: 26, delivered: 62, cancelled: 6, returned: 3 },
  },
  {
    label: "۲۲ آبان",
    date: "۲۲ آبان ۱۴۰۵",
    counts: { current: 19, delivered: 45, cancelled: 4, returned: 2 },
  },
  {
    label: "۲۳ آبان",
    date: "۲۳ آبان ۱۴۰۵",
    counts: { current: 24, delivered: 58, cancelled: 5, returned: 3 },
  },
  {
    label: "۲۴ آبان",
    date: "۲۴ آبان ۱۴۰۵",
    counts: { current: 27, delivered: 64, cancelled: 6, returned: 3 },
  },
  {
    label: "۲۵ آبان",
    date: "۲۵ آبان ۱۴۰۵",
    counts: { current: 22, delivered: 52, cancelled: 5, returned: 2 },
  },
  {
    label: "۲۶ آبان",
    date: "۲۶ آبان ۱۴۰۵",
    counts: { current: 30, delivered: 70, cancelled: 6, returned: 3 },
  },
  {
    label: "۲۷ آبان",
    date: "۲۷ آبان ۱۴۰۵",
    counts: { current: 28, delivered: 67, cancelled: 6, returned: 3 },
  },
  {
    label: "۲۸ آبان",
    date: "۲۸ آبان ۱۴۰۵",
    counts: { current: 25, delivered: 59, cancelled: 5, returned: 3 },
  },
  {
    label: "۲۹ آبان",
    date: "۲۹ آبان ۱۴۰۵",
    counts: { current: 31, delivered: 73, cancelled: 7, returned: 3 },
  },
  {
    label: "۳۰ آبان",
    date: "۳۰ آبان ۱۴۰۵",
    counts: { current: 27, delivered: 65, cancelled: 6, returned: 3 },
  },
  {
    label: "۱ آذر",
    date: "۱ آذر ۱۴۰۵",
    counts: { current: 33, delivered: 78, cancelled: 7, returned: 4 },
  },
  {
    label: "۲ آذر",
    date: "۲ آذر ۱۴۰۵",
    counts: { current: 30, delivered: 71, cancelled: 6, returned: 3 },
  },
  {
    label: "۳ آذر",
    date: "۳ آذر ۱۴۰۵",
    counts: { current: 26, delivered: 62, cancelled: 6, returned: 3 },
  },
  {
    label: "۴ آذر",
    date: "۴ آذر ۱۴۰۵",
    counts: { current: 35, delivered: 83, cancelled: 7, returned: 4 },
  },
  {
    label: "۵ آذر",
    date: "۵ آذر ۱۴۰۵",
    counts: { current: 32, delivered: 76, cancelled: 7, returned: 3 },
  },
  {
    label: "۶ آذر",
    date: "۶ آذر ۱۴۰۵",
    counts: { current: 29, delivered: 69, cancelled: 6, returned: 3 },
  },
  {
    label: "۷ آذر",
    date: "۷ آذر ۱۴۰۵",
    counts: { current: 37, delivered: 88, cancelled: 8, returned: 4 },
  },
  {
    label: "۸ آذر",
    date: "۸ آذر ۱۴۰۵",
    counts: { current: 34, delivered: 81, cancelled: 7, returned: 4 },
  },
  {
    label: "۹ آذر",
    date: "۹ آذر ۱۴۰۵",
    counts: { current: 31, delivered: 74, cancelled: 7, returned: 3 },
  },
  {
    label: "۱۰ آذر",
    date: "۱۰ آذر ۱۴۰۵",
    counts: { current: 39, delivered: 92, cancelled: 8, returned: 4 },
  },
  {
    label: "۱۱ آذر",
    date: "۱۱ آذر ۱۴۰۵",
    counts: { current: 36, delivered: 85, cancelled: 8, returned: 4 },
  },
  {
    label: "۱۲ آذر",
    date: "۱۲ آذر ۱۴۰۵",
    counts: { current: 33, delivered: 79, cancelled: 7, returned: 4 },
  },
  {
    label: "۱۳ آذر",
    date: "۱۳ آذر ۱۴۰۵",
    counts: { current: 42, delivered: 96, cancelled: 9, returned: 5 },
  },
  {
    label: "۱۴ آذر",
    date: "۱۴ آذر ۱۴۰۵",
    counts: { current: 38, delivered: 89, cancelled: 8, returned: 4 },
  },
];

// 12 Months
const yearPoints: OrderPoint[] = [
  {
    label: "دی",
    date: "دی ۱۴۰۴",
    counts: { current: 180, delivered: 920, cancelled: 85, returned: 34 },
  },
  {
    label: "بهمن",
    date: "بهمن ۱۴۰۴",
    counts: { current: 195, delivered: 1050, cancelled: 92, returned: 42 },
  },
  {
    label: "اسفند",
    date: "اسفند ۱۴۰۴",
    counts: { current: 230, delivered: 1180, cancelled: 105, returned: 48 },
  },
  {
    label: "فروردین",
    date: "فروردین ۱۴۰۵",
    counts: { current: 145, delivered: 760, cancelled: 68, returned: 29 },
  },
  {
    label: "اردیبهشت",
    date: "اردیبهشت ۱۴۰۵",
    counts: { current: 165, delivered: 890, cancelled: 73, returned: 35 },
  },
  {
    label: "خرداد",
    date: "خرداد ۱۴۰۵",
    counts: { current: 175, delivered: 940, cancelled: 81, returned: 38 },
  },
  {
    label: "تیر",
    date: "تیر ۱۴۰۵",
    counts: { current: 210, delivered: 1100, cancelled: 96, returned: 44 },
  },
  {
    label: "مرداد",
    date: "مرداد ۱۴۰۵",
    counts: { current: 205, delivered: 1080, cancelled: 89, returned: 41 },
  },
  {
    label: "شهریور",
    date: "شهریور ۱۴۰۵",
    counts: { current: 225, delivered: 1250, cancelled: 110, returned: 53 },
  },
  {
    label: "مهر",
    date: "مهر ۱۴۰۵",
    counts: { current: 240, delivered: 1320, cancelled: 115, returned: 56 },
  },
  {
    label: "آبان",
    date: "آبان ۱۴۰۵",
    counts: { current: 260, delivered: 1450, cancelled: 122, returned: 62 },
  },
  {
    label: "آذر",
    date: "آذر ۱۴۰۵",
    counts: { current: 275, delivered: 1580, cancelled: 130, returned: 68 },
  },
];

// All Time
const allPoints: OrderPoint[] = [
  {
    label: "۱۴۰۱",
    date: "سال ۱۴۰۱",
    counts: { current: 320, delivered: 8200, cancelled: 710, returned: 280 },
  },
  {
    label: "۱۴۰۲",
    date: "سال ۱۴۰۲",
    counts: { current: 450, delivered: 12400, cancelled: 980, returned: 390 },
  },
  {
    label: "۱۴۰۳",
    date: "سال ۱۴۰۳",
    counts: { current: 590, delivered: 16800, cancelled: 1250, returned: 510 },
  },
  {
    label: "۱۴۰۴",
    date: "سال ۱۴۰۴",
    counts: { current: 810, delivered: 24100, cancelled: 1680, returned: 720 },
  },
  {
    label: "۱۴۰۵",
    date: "سال ۱۴۰۵",
    counts: { current: 1050, delivered: 30200, cancelled: 1940, returned: 850 },
  },
];

export const ORDERS_MOCK_DATA: Record<
  OrdersPeriod,
  OrdersPeriodData
> = {
  week: {
    title: "۷ روز گذشته",
    description: "بررسی تعداد سفارشات در هفته اخیر",
    points: weekPoints,
  },
  month: {
    title: "۳۰ روز گذشته",
    description: "بررسی تعداد سفارشات در ماه اخیر",
    points: monthPoints,
  },
  year: {
    title: "۱ سال گذشته",
    description: "بررسی تعداد سفارشات در سال اخیر",
    points: yearPoints,
  },
  all: {
    title: "کل سفارشات",
    description: "بررسی تعداد سفارشات در تمام سال‌ها",
    points: allPoints,
  },
};

export type OrderChartStatus = OrderStatus | "all";

export const ORDER_ALL_STYLE = {
  label: "همه سفارشات",
  color: "#3B82F6",
  lightColor: "#60A5FA",
  background: "rgba(59,130,246,0.12)",
  shadow: "rgba(59,130,246,0.22)",
};

export function getOrderCount(
  point: OrderPoint,
  status: OrderChartStatus
): number {
  if (status === "all") {
    return (
      point.counts.current +
      point.counts.delivered +
      point.counts.cancelled +
      point.counts.returned
    );
  }

  return point.counts[status];
}
