
export type RevenuePeriod = "week" | "month" | "year" | "all";

export interface RevenuePoint {
  label: string;
  date: string;
  amount: number;
}

export interface RevenuePeriodData {
  title: string;
  description: string;
  points: RevenuePoint[];
}

export const REVENUE_PERIODS: {
  id: RevenuePeriod;
  label: string;
}[] = [
  { id: "week", label: "۷ روز گذشته" },
  { id: "month", label: "۳۰ روز گذشته" },
  { id: "year", label: "۱ سال گذشته" },
  { id: "all", label: "کل درآمد" },
];

export const REVENUE_MOCK_DATA: Record<
  RevenuePeriod,
  RevenuePeriodData
> = {
  week: {
    title: "درآمد هفتگی",
    description: "میزان درآمد در ۷ روز گذشته",
    points: [
      { label: "۸ آذر", date: "۸ آذر ۱۴۰۵", amount: 12500000 },
      { label: "۹ آذر", date: "۹ آذر ۱۴۰۵", amount: 15800000 },
      { label: "۱۰ آذر", date: "۱۰ آذر ۱۴۰۵", amount: 11200000 },
      { label: "۱۱ آذر", date: "۱۱ آذر ۱۴۰۵", amount: 21400000 },
      { label: "۱۲ آذر", date: "۱۲ آذر ۱۴۰۵", amount: 17600000 },
      { label: "۱۳ آذر", date: "۱۳ آذر ۱۴۰۵", amount: 28500000 },
      { label: "۱۴ آذر", date: "۱۴ آذر ۱۴۰۵", amount: 19200000 },
    ],
  },

  month: {
    title: "درآمد ماهانه",
    description: "میزان درآمد در ۳۰ روز گذشته",
    points: [
      { label: "۱۵ آبان", date: "۱۵ آبان ۱۴۰۵", amount: 8500000 },
      { label: "۱۶ آبان", date: "۱۶ آبان ۱۴۰۵", amount: 11200000 },
      { label: "۱۷ آبان", date: "۱۷ آبان ۱۴۰۵", amount: 9800000 },
      { label: "۱۸ آبان", date: "۱۸ آبان ۱۴۰۵", amount: 14500000 },
      { label: "۱۹ آبان", date: "۱۹ آبان ۱۴۰۵", amount: 13200000 },
      { label: "۲۰ آبان", date: "۲۰ آبان ۱۴۰۵", amount: 18500000 },
      { label: "۲۱ آبان", date: "۲۱ آبان ۱۴۰۵", amount: 15600000 },
      { label: "۲۲ آبان", date: "۲۲ آبان ۱۴۰۵", amount: 22000000 },
      { label: "۲۳ آبان", date: "۲۳ آبان ۱۴۰۵", amount: 17800000 },
      { label: "۲۴ آبان", date: "۲۴ آبان ۱۴۰۵", amount: 19500000 },
      { label: "۲۵ آبان", date: "۲۵ آبان ۱۴۰۵", amount: 24500000 },
      { label: "۲۶ آبان", date: "۲۶ آبان ۱۴۰۵", amount: 21000000 },
      { label: "۲۷ آبان", date: "۲۷ آبان ۱۴۰۵", amount: 16800000 },
      { label: "۲۸ آبان", date: "۲۸ آبان ۱۴۰۵", amount: 27500000 },
      { label: "۲۹ آبان", date: "۲۹ آبان ۱۴۰۵", amount: 23200000 },
      { label: "۳۰ آبان", date: "۳۰ آبان ۱۴۰۵", amount: 31000000 },
      { label: "۱ آذر", date: "۱ آذر ۱۴۰۵", amount: 26500000 },
      { label: "۲ آذر", date: "۲ آذر ۱۴۰۵", amount: 19800000 },
      { label: "۳ آذر", date: "۳ آذر ۱۴۰۵", amount: 28500000 },
      { label: "۴ آذر", date: "۴ آذر ۱۴۰۵", amount: 24500000 },
      { label: "۵ آذر", date: "۵ آذر ۱۴۰۵", amount: 32500000 },
      { label: "۶ آذر", date: "۶ آذر ۱۴۰۵", amount: 27800000 },
      { label: "۷ آذر", date: "۷ آذر ۱۴۰۵", amount: 35200000 },
      { label: "۸ آذر", date: "۸ آذر ۱۴۰۵", amount: 29500000 },
      { label: "۹ آذر", date: "۹ آذر ۱۴۰۵", amount: 38500000 },
      { label: "۱۰ آذر", date: "۱۰ آذر ۱۴۰۵", amount: 31200000 },
      { label: "۱۱ آذر", date: "۱۱ آذر ۱۴۰۵", amount: 42000000 },
      { label: "۱۲ آذر", date: "۱۲ آذر ۱۴۰۵", amount: 36800000 },
      { label: "۱۳ آذر", date: "۱۳ آذر ۱۴۰۵", amount: 48500000 },
      { label: "۱۴ آذر", date: "۱۴ آذر ۱۴۰۵", amount: 39500000 },
    ],
  },

  year: {
    title: "درآمد سالانه",
    description: "میزان درآمد در ۱۲ ماه گذشته",
    points: [
      { label: "دی", date: "دی ۱۴۰۴", amount: 295000000 },
      { label: "بهمن", date: "بهمن ۱۴۰۴", amount: 335000000 },
      { label: "اسفند", date: "اسفند ۱۴۰۴", amount: 390000000 },
      { label: "فروردین", date: "فروردین ۱۴۰۵", amount: 185000000 },
      { label: "اردیبهشت", date: "اردیبهشت ۱۴۰۵", amount: 220000000 },
      { label: "خرداد", date: "خرداد ۱۴۰۵", amount: 205000000 },
      { label: "تیر", date: "تیر ۱۴۰۵", amount: 265000000 },
      { label: "مرداد", date: "مرداد ۱۴۰۵", amount: 245000000 },
      { label: "شهریور", date: "شهریور ۱۴۰۵", amount: 310000000 },
      { label: "مهر", date: "مهر ۱۴۰۵", amount: 285000000 },
      { label: "آبان", date: "آبان ۱۴۰۵", amount: 360000000 },
      { label: "آذر", date: "آذر ۱۴۰۵", amount: 420000000 },
    ],
  },

  all: {
    title: "کل درآمد",
    description: "مجموع درآمد ثبت‌شده در تمام سال‌ها",
    points: [
      { label: "۱۴۰۱", date: "سال ۱۴۰۱", amount: 1250000000 },
      { label: "۱۴۰۲", date: "سال ۱۴۰۲", amount: 1850000000 },
      { label: "۱۴۰۳", date: "سال ۱۴۰۳", amount: 2450000000 },
      { label: "۱۴۰۴", date: "سال ۱۴۰۴", amount: 3850000000 },
      { label: "۱۴۰۵", date: "سال ۱۴۰۵", amount: 4650000000 },
    ],
  },
};
