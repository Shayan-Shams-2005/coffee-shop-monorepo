
"use client";

import { useMemo, useState } from "react";

import OrdersHeader from "./OrdersHeader";
import OrdersSummary from "./OrdersSummary";
import OrdersChart from "./OrdersChart";
import OrdersDetails from "./OrdersDetails";

import {
  ORDERS_MOCK_DATA,
  ORDER_STATUS_STYLES,
} from "../../data/ordersMockData";

import type {
  OrderStatus,
  OrdersPeriod,
} from "../../data/ordersMockData";

export default function OrdersAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<OrdersPeriod>("month");

  const [selectedStatus, setSelectedStatus] =
    useState<OrderStatus>("current");

  const [selectedPointIndex, setSelectedPointIndex] =
    useState<number | null>(0);

  const currentData = ORDERS_MOCK_DATA[selectedPeriod];

  const points = useMemo(
    () => currentData?.points ?? [],
    [currentData]
  );

  const statusStyle = ORDER_STATUS_STYLES[selectedStatus];

  const peakIndex = useMemo(() => {
    if (!points.length) return 0;

    return points.reduce(
      (bestIndex, point, index, array) =>
        point.counts[selectedStatus] >
        (array[bestIndex]?.counts[selectedStatus] ?? -1)
          ? index
          : bestIndex,
      0
    );
  }, [points, selectedStatus]);

  const selectedPoint =
    selectedPointIndex !== null
      ? points[selectedPointIndex]
      : undefined;

  const handlePeriodChange = (period: OrdersPeriod) => {
    setSelectedPeriod(period);
    setSelectedPointIndex(0);
  };

  const handleStatusChange = (status: OrderStatus) => {
    setSelectedStatus(status);
    setSelectedPointIndex(0);
  };

  return (
    <section className="space-y-5">
      <OrdersHeader
        period={selectedPeriod}
        status={selectedStatus}
        onPeriodChange={handlePeriodChange}
        onStatusChange={handleStatusChange}
        title="تحلیل سفارشات"
        description="بررسی روند و وضعیت سفارشات فروشگاه نئو کافه"
      />

      <OrdersSummary
        points={points}
        status={selectedStatus}
      />

      <section className="overflow-hidden rounded-[24px] border border-[#E5ECE6] bg-white shadow-[0_8px_35px_rgba(30,40,30,0.045)] dark:border-[#3B2A20] dark:bg-[#211A15]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#EDF0EC] px-5 py-5 dark:border-[#38271E] sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="text-base font-extrabold text-[#344239] dark:text-[#F1E5D8]">
              روند تغییرات سفارشات
            </h3>

            <p className="mt-1.5 text-[11px] text-[#929A94] dark:text-[#A99788]">
              {currentData?.description ??
                "بررسی روند سفارشات در بازه انتخاب‌شده"}
            </p>
          </div>

          <div
            className="flex w-fit items-center gap-2 rounded-xl px-3 py-2"
            style={{
              backgroundColor: statusStyle.background,
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: statusStyle.color,
                boxShadow: `0 0 8px ${statusStyle.shadow}`,
              }}
            />

            <span
              className="text-[11px] font-bold"
              style={{ color: statusStyle.color }}
            >
              {new Intl.NumberFormat("fa-IR").format(points.length)} نقطه اطلاعاتی
            </span>
          </div>
        </div>

        <OrdersChart
          points={points}
          status={selectedStatus}
          selectedIndex={selectedPointIndex}
          onSelect={setSelectedPointIndex}
        />

        {selectedPoint && selectedPointIndex !== null && (
          <OrdersDetails
            point={selectedPoint}
            index={selectedPointIndex}
            totalPoints={points.length}
            peakIndex={peakIndex}
            status={selectedStatus}
          />
        )}
      </section>
    </section>
  );
}
