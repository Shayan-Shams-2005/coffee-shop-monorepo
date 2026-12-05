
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

  const currentData = ORDERS_MOCK_DATA[selectedPeriod];

  const points = useMemo(
    () => currentData?.points ?? [],
    [currentData]
  );

  const statusStyle = ORDER_STATUS_STYLES[selectedStatus];

  return (
    <section
      dir="rtl"
      className="
        relative w-full overflow-hidden rounded-3xl
        border border-[#E8E1D9] bg-[#FFFCF8]
        p-4 shadow-[0_4px_24px_rgba(104,67,39,0.045)]
        sm:p-6 lg:p-7
        dark:border-[#493326] dark:bg-[#1F130E]
        dark:shadow-[0_4px_28px_rgba(0,0,0,0.16)]
      "
    >
      {/* Top Accent */}
      <div
        className="absolute right-0 top-0 h-[3px] w-1/3 rounded-full transition-colors duration-300"
        style={{ backgroundColor: statusStyle.color }}
      />

      <div className="space-y-7">
        <OrdersHeader
          period={selectedPeriod}
          status={selectedStatus}
          onPeriodChange={setSelectedPeriod}
          onStatusChange={setSelectedStatus}
          title="تحلیل سفارشات"
          description="بررسی روند و وضعیت سفارشات فروشگاه نئو کافه"
        />

        <OrdersSummary
          points={points}
          status={selectedStatus}
        />

        <div
          className="
            rounded-2xl border border-[#E8E1D9]
            bg-white/70 p-4 sm:p-5
            dark:border-[#493326] dark:bg-[#24150F]/70
          "
        >
          <OrdersChart
            points={points}
            status={selectedStatus}
          />
        </div>

        <OrdersDetails
          points={points}
          status={selectedStatus}
        />
      </div>
    </section>
  );
}
