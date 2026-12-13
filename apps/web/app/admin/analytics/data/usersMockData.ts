export type UsersPeriod = "week" | "month" | "year" | "all";

export type UserMetric = "registered" | "online";

export interface UserPoint {
  label: string;
  date: string;
  registered: number;
  online: number;
}

export const USERS_PERIODS: {
  id: UsersPeriod;
  label: string;
}[] = [
  { id: "week", label: "۷ روز گذشته" },
  { id: "month", label: "۳۰ روز گذشته" },
  { id: "year", label: "۱ سال گذشته" },
  { id: "all", label: "کل" },
];

export const USER_METRICS: {
  id: UserMetric;
  label: string;
}[] = [
  { id: "registered", label: "کاربران ثبت‌نام‌شده" },
  { id: "online", label: "کاربران آنلاین" },
];

export const USER_METRIC_STYLES: Record<
  UserMetric,
  {
    label: string;
    color: string;
    lightColor: string;
    background: string;
    shadow: string;
  }
> = {
  registered: {
    label: "کاربران ثبت‌نام‌شده",
    color: "#8B72CE",
    lightColor: "#B09AE8",
    background: "rgba(139, 114, 206, 0.12)",
    shadow: "rgba(139, 114, 206, 0.25)",
  },
  online: {
    label: "کاربران آنلاین",
    color: "#10B981",
    lightColor: "#34D399",
    background: "rgba(16, 185, 129, 0.12)",
    shadow: "rgba(16, 185, 129, 0.25)",
  },
};

export const USERS_MOCK_DATA: Record<
  UsersPeriod,
  {
    title: string;
    description: string;
    points: UserPoint[];
  }
> = {
  week: {
    title: "۷ روز گذشته",
    description: "آمار کاربران در هفت روز اخیر",
    points: [
      { label: "شنبه", date: "۱۴۰۵/۰۹/۰۱", registered: 18, online: 42 },
      { label: "یکشنبه", date: "۱۴۰۵/۰۹/۰۲", registered: 24, online: 56 },
      { label: "دوشنبه", date: "۱۴۰۵/۰۹/۰۳", registered: 21, online: 49 },
      { label: "سه‌شنبه", date: "۱۴۰۵/۰۹/۰۴", registered: 35, online: 68 },
      { label: "چهارشنبه", date: "۱۴۰۵/۰۹/۰۵", registered: 29, online: 61 },
      { label: "پنجشنبه", date: "۱۴۰۵/۰۹/۰۶", registered: 42, online: 83 },
      { label: "جمعه", date: "۱۴۰۵/۰۹/۰۷", registered: 48, online: 96 },
    ],
  },

  month: {
    title: "۳۰ روز گذشته",
    description: "آمار کاربران در سی روز اخیر",
    points: [
      { label: "۱", date: "۱۴۰۵/۰۸/۰۸", registered: 15, online: 38 },
      { label: "۴", date: "۱۴۰۵/۰۸/۱۱", registered: 22, online: 46 },
      { label: "۷", date: "۱۴۰۵/۰۸/۱۴", registered: 19, online: 43 },
      { label: "۱۰", date: "۱۴۰۵/۰۸/۱۷", registered: 31, online: 62 },
      { label: "۱۳", date: "۱۴۰۵/۰۸/۲۰", registered: 28, online: 57 },
      { label: "۱۶", date: "۱۴۰۵/۰۸/۲۳", registered: 38, online: 74 },
      { label: "۱۹", date: "۱۴۰۵/۰۸/۲۶", registered: 34, online: 69 },
      { label: "۲۲", date: "۱۴۰۵/۰۸/۲۹", registered: 45, online: 88 },
      { label: "۲۵", date: "۱۴۰۵/۰۹/۰۲", registered: 41, online: 82 },
      { label: "۳۰", date: "۱۴۰۵/۰۹/۰۷", registered: 54, online: 105 },
    ],
  },

  year: {
    title: "۱ سال گذشته",
    description: "آمار کاربران در دوازده ماه اخیر",
    points: [
      { label: "دی", date: "۱۴۰۴/۱۰", registered: 120, online: 180 },
      { label: "بهمن", date: "۱۴۰۴/۱۱", registered: 145, online: 210 },
      { label: "اسفند", date: "۱۴۰۴/۱۲", registered: 138, online: 195 },
      { label: "فروردین", date: "۱۴۰۵/۰۱", registered: 175, online: 245 },
      { label: "اردیبهشت", date: "۱۴۰۵/۰۲", registered: 162, online: 230 },
      { label: "خرداد", date: "۱۴۰۵/۰۳", registered: 205, online: 280 },
      { label: "تیر", date: "۱۴۰۵/۰۴", registered: 194, online: 265 },
      { label: "مرداد", date: "۱۴۰۵/۰۵", registered: 230, online: 310 },
      { label: "شهریور", date: "۱۴۰۵/۰۶", registered: 218, online: 295 },
      { label: "مهر", date: "۱۴۰۵/۰۷", registered: 265, online: 350 },
      { label: "آبان", date: "۱۴۰۵/۰۸", registered: 248, online: 330 },
      { label: "آذر", date: "۱۴۰۵/۰۹", registered: 310, online: 410 },
    ],
  },

  all: {
    title: "تمام دوره‌ها",
    description: "آمار کاربران از ابتدای فعالیت فروشگاه",
    points: [
      { label: "۱۴۰۰", date: "سال ۱۴۰۰", registered: 85, online: 120 },
      { label: "۱۴۰۱", date: "سال ۱۴۰۱", registered: 130, online: 185 },
      { label: "۱۴۰۲", date: "سال ۱۴۰۲", registered: 190, online: 260 },
      { label: "۱۴۰۳", date: "سال ۱۴۰۳", registered: 245, online: 340 },
      { label: "۱۴۰۴", date: "سال ۱۴۰۴", registered: 290, online: 390 },
      { label: "۱۴۰۵", date: "سال ۱۴۰۵", registered: 420, online: 520 },
    ],
  },
};

export const getUserCount = (
  point: UserPoint,
  metric: UserMetric
) => point[metric];

export const getUsersTotal = (
  points: UserPoint[],
  metric: UserMetric
) =>
  points.reduce(
    (total, point) => total + getUserCount(point, metric),
    0
  );