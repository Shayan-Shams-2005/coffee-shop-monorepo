
import {
  ORDERS_MOCK_DATA,
  getOrderCount,
  type OrderStatus,
  type OrdersPeriod,
} from "./ordersMockData";

export type OrdersTimeStatus = OrderStatus | "all";

export interface OrdersHeatmapCell {
  dayIndex: number;
  day: string;
  hour: number;
  orders: number;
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

// الگوی فرضی فعالیت در روزهای هفته
const DAY_WEIGHTS = [1.05, 1.12, 1.08, 1.15, 1.28, 1.2, 0.82];

// الگوی فرضی فعالیت در ساعت‌های شبانه‌روز
const getHourWeight = (hour: number) => {
  const morning = Math.exp(-Math.pow((hour - 10) / 2.5, 2));
  const afternoon = Math.exp(-Math.pow((hour - 14) / 3, 2));
  const evening = Math.exp(-Math.pow((hour - 20) / 2.5, 2));

  return 0.12 + morning * 0.65 + afternoon * 0.85 + evening * 1.2;
};

// محاسبه مجموع سفارش‌ها بر اساس وضعیت انتخاب‌شده
const getTotalOrders = (
  period: OrdersPeriod,
  status: OrdersTimeStatus
) => {
  return ORDERS_MOCK_DATA[period].points.reduce(
    (total, point) => total + getOrderCount(point, status),
    0
  );
};

export const getOrdersHeatmapData = (
  period: OrdersPeriod,
  status: OrdersTimeStatus = "all"
): OrdersHeatmapCell[] => {
  const totalOrders = getTotalOrders(period, status);

  const weightedCells = DAYS.flatMap((day, dayIndex) =>
    Array.from({ length: 24 }, (_, hour) => {
      const weight =
        (DAY_WEIGHTS[dayIndex] ?? 1) * getHourWeight(hour);

      return {
        dayIndex,
        day,
        hour,
        weight,
      };
    })
  );

  const totalWeight = weightedCells.reduce(
    (sum, cell) => sum + cell.weight,
    0
  );

  const allocated = weightedCells.map((cell) => {
    const exactValue = (cell.weight / totalWeight) * totalOrders;
    const orders = Math.floor(exactValue);

    return {
      ...cell,
      orders,
      remainder: exactValue - orders,
    };
  });

  // حفظ مجموع دقیق سفارش‌ها پس از گرد کردن
  const allocatedTotal = allocated.reduce(
    (sum, cell) => sum + cell.orders,
    0
  );

  const remaining = totalOrders - allocatedTotal;

  const remainderOrder = [...allocated].sort(
    (a, b) => b.remainder - a.remainder
  );

  for (let index = 0; index < remaining; index++) {
    const target = remainderOrder[index];

    if (!target) continue;

    const cell = allocated.find(
      (item) =>
        item.dayIndex === target.dayIndex &&
        item.hour === target.hour
    );

    if (cell) cell.orders += 1;
  }

  return allocated.map(({ dayIndex, day, hour, orders }) => ({
    dayIndex,
    day,
    hour,
    orders,
  }));
};

export interface OrdersDailyItem {
  dayIndex: number;
  day: string;
  orders: number;
}

export const getOrdersDailyData = (
  period: OrdersPeriod,
  status: OrdersTimeStatus = "all"
): OrdersDailyItem[] => {
  const heatmapData = getOrdersHeatmapData(period, status);

  return DAYS.map((day, dayIndex) => ({
    dayIndex,
    day,
    orders: heatmapData
      .filter((cell) => cell.dayIndex === dayIndex)
      .reduce((total, cell) => total + cell.orders, 0),
  }));
};
