
import type { RevenuePeriod } from "./revenueMockData";

export interface RevenueHeatmapCell {
  day: string;
  dayIndex: number;
  hour: number;
  revenue: number;
}

export interface RevenueDailyData {
  day: string;
  dayIndex: number;
  revenue: number;
}

const DAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

// الگوی تقریبی میزان درآمد در ساعت‌های مختلف شبانه‌روز
const HOURLY_PATTERN = [
  0.08, 0.04, 0.03, 0.02, 0.02, 0.04,
  0.08, 0.15, 0.25, 0.32, 0.38, 0.42,
  0.48, 0.45, 0.38, 0.34, 0.4, 0.55,
  0.75, 0.95, 1.0, 0.88, 0.55, 0.25,
];

// تفاوت تقریبی درآمد روزهای هفته
const DAILY_PATTERN = [
  0.85,
  0.92,
  0.95,
  1.0,
  1.12,
  1.3,
  1.18,
];

// ضریب نمونه برای بازه‌های زمانی مختلف
const PERIOD_MULTIPLIER: Record<RevenuePeriod, number> = {
  week: 1,
  month: 4,
  year: 52,
  all: 260,
};

// دریافت داده‌های Heatmap
export const getRevenueHeatmapData = (
  period: RevenuePeriod
): RevenueHeatmapCell[] => {
  const periodMultiplier = PERIOD_MULTIPLIER[period];

  return DAYS.flatMap((day, dayIndex) =>
    HOURLY_PATTERN.map((hourMultiplier, hour) => {
      // تغییرات کوچک و ثابت برای طبیعی‌تر شدن داده‌های Mock
      const variation =
        0.9 + ((dayIndex * 7 + hour * 3) % 11) / 50;

      const dailyMultiplier = DAILY_PATTERN[dayIndex] ?? 1;

      const revenue =
        8_500_000 *
        dailyMultiplier *
        hourMultiplier *
        variation *
        periodMultiplier;

      return {
        day,
        dayIndex,
        hour,
        revenue: Math.round(revenue / 1000) * 1000,
      };
    })
  );
};

// محاسبه مجموع درآمد هر روز هفته از داده‌های Heatmap
export const getRevenueDailyData = (
  period: RevenuePeriod
): RevenueDailyData[] => {
  const heatmapData = getRevenueHeatmapData(period);

  return DAYS.map((day, dayIndex) => ({
    day,
    dayIndex,
    revenue: heatmapData
      .filter((cell) => cell.dayIndex === dayIndex)
      .reduce((total, cell) => total + cell.revenue, 0),
  }));
};
