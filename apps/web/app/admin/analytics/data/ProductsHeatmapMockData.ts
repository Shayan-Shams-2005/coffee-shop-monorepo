
import type {
  ProductStatus,
  ProductsPeriod,
} from "./productsMockData";

export type ProductsTimeStatus = ProductStatus;

export interface ProductsDailyPoint {
  dayIndex: number;
  day: string;
  products: number;
}

export interface ProductsHeatmapCell {
  dayIndex: number;
  day: string;
  hour: number;
  products: number;
}

export const PRODUCTS_DAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
] as const;

const DAILY_PRODUCT_DATA: Record<
  ProductsPeriod,
  Record<Exclude<ProductStatus, "all">, number[]>
> = {
  week: {
    available: [32, 38, 35, 44, 40, 48, 42],
    discounted: [7, 9, 8, 11, 10, 13, 9],
    unavailable: [9, 8, 10, 7, 11, 8, 9],
  },

  month: {
    available: [42, 48, 45, 54, 50, 58, 52],
    discounted: [10, 12, 11, 14, 13, 16, 12],
    unavailable: [12, 10, 13, 9, 14, 11, 12],
  },

  year: {
    available: [55, 62, 58, 68, 64, 72, 66],
    discounted: [13, 15, 14, 17, 16, 19, 15],
    unavailable: [15, 13, 16, 12, 17, 14, 15],
  },

  all: {
    available: [65, 72, 68, 78, 74, 82, 76],
    discounted: [16, 18, 17, 20, 19, 22, 18],
    unavailable: [18, 16, 19, 15, 20, 17, 18],
  },
};

const PERIOD_MULTIPLIERS: Record<ProductsPeriod, number> = {
  week: 0.75,
  month: 1,
  year: 1.3,
  all: 1.55,
};

// Daily product statistics
export function getProductsDailyData(
  period: ProductsPeriod,
  status: ProductsTimeStatus
): ProductsDailyPoint[] {
  const data = DAILY_PRODUCT_DATA[period];

  return PRODUCTS_DAYS.map((day, dayIndex) => {
    const available = data.available[dayIndex] ?? 0;
    const discounted = data.discounted[dayIndex] ?? 0;
    const unavailable = data.unavailable[dayIndex] ?? 0;

    const counts: Record<ProductStatus, number> = {
      all: available + unavailable,
      available,
      discounted,
      unavailable,
    };

    return {
      dayIndex,
      day,
      products: counts[status],
    };
  });
}

// Hourly activity pattern used by the products heatmap
const HOURLY_ACTIVITY: readonly number[] = [
  1, 1, 1, 0, 0, 0, 1, 2,
  3, 5, 7, 8, 7, 6, 6, 7,
  8, 9, 8, 7, 5, 4, 3, 2,
];

const DAY_MULTIPLIERS: readonly number[] = [
  0.95,
  1.05,
  1.1,
  1.15,
  1.2,
  1.35,
  0.85,
];

const STATUS_MULTIPLIERS: Record<ProductStatus, number> = {
  all: 1,
  available: 0.72,
  discounted: 0.2,
  unavailable: 0.28,
};

export function getProductsHeatmapData(
  period: ProductsPeriod,
  status: ProductsTimeStatus
): ProductsHeatmapCell[] {
  const periodMultiplier = PERIOD_MULTIPLIERS[period];
  const statusMultiplier = STATUS_MULTIPLIERS[status];

  return PRODUCTS_DAYS.flatMap((day, dayIndex) =>
    HOURLY_ACTIVITY.map((activity, hour) => {
      const dayMultiplier =
        DAY_MULTIPLIERS[dayIndex] ?? 1;

      const variation =
        ((dayIndex * 7 + hour * 3) % 5) * 0.12;

      const value = Math.round(
        activity *
          dayMultiplier *
          periodMultiplier *
          statusMultiplier *
          (1 + variation)
      );

      return {
        dayIndex,
        day,
        hour,
        products: value,
      };
    })
  );
}
