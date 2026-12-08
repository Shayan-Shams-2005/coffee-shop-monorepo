
export type ProductsPeriod = "week" | "month" | "year" | "all";

export type ProductStatus =
  | "all"
  | "available"
  | "discounted"
  | "unavailable";

export interface ProductPoint {
  label: string;
  date: string;
  counts: Record<ProductStatus, number>;
}

export interface ProductsPeriodData {
  title: string;
  description: string;
  points: ProductPoint[];
}

export interface ProductStatusStyle {
  label: string;
  color: string;
  lightColor: string;
  background: string;
  shadow: string;
}

export const PRODUCTS_PERIODS: {
  id: ProductsPeriod;
  label: string;
}[] = [
  { id: "week", label: "۷ روز گذشته" },
  { id: "month", label: "۳۰ روز گذشته" },
  { id: "year", label: "۱۲ ماه گذشته" },
  { id: "all", label: "کل" },
];

export const PRODUCT_STATUSES: {
  id: ProductStatus;
  label: string;
}[] = [
  { id: "all", label: "کل محصولات" },
  { id: "available", label: "محصولات موجود" },
  { id: "discounted", label: "محصولات تخفیف‌خورده" },
  { id: "unavailable", label: "محصولات ناموجود" },
];

export const PRODUCT_STATUS_STYLES: Record<
  ProductStatus,
  ProductStatusStyle
> = {
  all: {
    label: "کل محصولات",
    color: "#8B72CE",
    lightColor: "#B09BE8",
    background: "rgba(139, 114, 206, 0.12)",
    shadow: "rgba(139, 114, 206, 0.25)",
  },
  available: {
    label: "محصولات موجود",
    color: "#10B981",
    lightColor: "#34D399",
    background: "rgba(16, 185, 129, 0.12)",
    shadow: "rgba(16, 185, 129, 0.25)",
  },
  discounted: {
    label: "محصولات تخفیف‌خورده",
    color: "#F97316",
    lightColor: "#FB923C",
    background: "rgba(249, 115, 22, 0.12)",
    shadow: "rgba(249, 115, 22, 0.25)",
  },
  unavailable: {
    label: "محصولات ناموجود",
    color: "#EF4444",
    lightColor: "#F87171",
    background: "rgba(239, 68, 68, 0.12)",
    shadow: "rgba(239, 68, 68, 0.25)",
  },
};

const createPoint = (
  label: string,
  date: string,
  all: number,
  available: number,
  discounted: number,
  unavailable: number
): ProductPoint => ({
  label,
  date,
  counts: {
    all,
    available,
    discounted,
    unavailable,
  },
});

export const PRODUCTS_PERIOD_DATA: Record<
  ProductsPeriod,
  ProductsPeriodData
> = {
  week: {
    title: "۷ روز گذشته",
    description: "روند تغییرات موجودی محصولات در هفته اخیر",
    points: [
      createPoint("شنبه", "شنبه", 320, 248, 42, 72),
      createPoint("یکشنبه", "یکشنبه", 323, 251, 44, 72),
      createPoint("دوشنبه", "دوشنبه", 326, 253, 46, 73),
      createPoint("سه‌شنبه", "سه‌شنبه", 330, 256, 48, 74),
      createPoint("چهارشنبه", "چهارشنبه", 334, 259, 49, 75),
      createPoint("پنجشنبه", "پنجشنبه", 340, 263, 52, 77),
      createPoint("جمعه", "جمعه", 348, 270, 55, 78),
    ],
  },

  month: {
    title: "۳۰ روز گذشته",
    description: "روند تغییرات محصولات در ۳۰ روز اخیر",
    points: [
      createPoint("۱", "روز اول", 310, 240, 38, 70),
      createPoint("۴", "روز چهارم", 313, 242, 40, 71),
      createPoint("۷", "روز هفتم", 316, 244, 41, 72),
      createPoint("۱۰", "روز دهم", 320, 247, 43, 73),
      createPoint("۱۳", "روز سیزدهم", 324, 250, 45, 74),
      createPoint("۱۶", "روز شانزدهم", 327, 252, 46, 75),
      createPoint("۱۹", "روز نوزدهم", 332, 256, 48, 76),
      createPoint("۲۲", "روز بیست‌ودوم", 337, 260, 50, 77),
      createPoint("۲۵", "روز بیست‌وپنجم", 342, 264, 52, 78),
      createPoint("۳۰", "روز سی‌ام", 348, 270, 55, 78),
    ],
  },

  year: {
    title: "۱۲ ماه گذشته",
    description: "روند تغییرات محصولات در یک سال گذشته",
    points: [
      createPoint("فروردین", "فروردین", 260, 205, 28, 55),
      createPoint("اردیبهشت", "اردیبهشت", 266, 209, 30, 57),
      createPoint("خرداد", "خرداد", 272, 213, 32, 59),
      createPoint("تیر", "تیر", 278, 217, 34, 61),
      createPoint("مرداد", "مرداد", 284, 221, 36, 63),
      createPoint("شهریور", "شهریور", 290, 225, 38, 65),
      createPoint("مهر", "مهر", 298, 231, 40, 67),
      createPoint("آبان", "آبان", 306, 237, 42, 69),
      createPoint("آذر", "آذر", 314, 243, 44, 71),
      createPoint("دی", "دی", 322, 249, 47, 73),
      createPoint("بهمن", "بهمن", 335, 259, 51, 76),
      createPoint("اسفند", "اسفند", 348, 270, 55, 78),
    ],
  },

  all: {
    title: "کل دوره",
    description: "روند کلی تغییرات محصولات فروشگاه",
    points: [
      createPoint("فروردین", "فروردین سال اول", 85, 68, 8, 17),
      createPoint("اردیبهشت", "اردیبهشت سال اول", 102, 80, 11, 22),
      createPoint("خرداد", "خرداد سال اول", 118, 92, 14, 26),
      createPoint("تیر", "تیر سال اول", 137, 106, 17, 31),
      createPoint("مرداد", "مرداد سال اول", 155, 120, 20, 35),
      createPoint("شهریور", "شهریور سال اول", 178, 138, 23, 40),
      createPoint("مهر", "مهر سال اول", 202, 157, 26, 45),
      createPoint("آبان", "آبان سال اول", 225, 174, 29, 51),
      createPoint("آذر", "آذر سال اول", 248, 192, 32, 56),
      createPoint("دی", "دی سال اول", 275, 213, 37, 62),
      createPoint("بهمن", "بهمن سال اول", 310, 240, 45, 70),
      createPoint("اسفند", "اسفند سال اول", 348, 270, 55, 78),
    ],
  },
};
