
"use client";

import { useState } from "react";

import AnalyticsHeader from "./components/AnalyticsHeader";
import MetricSelector from "./components/MetricSelector";
import MetricChart from "./components/MetricChart";

import RevenueAnalytics from "./components/RevenueAnalytics";
import OrdersAnalytics from "./components/OrdersAnalytics";
import ProductsAnalytics from "./components/ProductsAnalytics";
import UsersAnalytics from "./components/UsersAnalytics";

import { METRICS } from "./constants";
import type { MetricId, PeriodId } from "./types";

export default function AnalyticsPage() {
  const [selectedMetric, setSelectedMetric] =
    useState<MetricId>("revenue");

  const [selectedPeriod, setSelectedPeriod] =
    useState<PeriodId>("month");

  const activeMetric = METRICS.find(
    (item) => item.id === selectedMetric
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full pb-10 text-[#30343B] dark:text-[#E9E1D8]"
    >
      <div className="mx-auto w-full xl:w-4/5">
        <AnalyticsHeader />

        <MetricSelector
          selectedMetric={selectedMetric}
          onMetricChange={setSelectedMetric}
        />

        {/* Revenue Analytics */}
        {selectedMetric === "revenue" && (
          <RevenueAnalytics />
        )}

        {/* Orders Analytics */}
        {selectedMetric === "orders" && (
          <OrdersAnalytics />
        )}

        {/* Products Analytics */}
        {selectedMetric === "products" && (
          <ProductsAnalytics />
        )}

        {/* Users Analytics */}
        {selectedMetric === "users" && (
          <UsersAnalytics />
        )}

        {/* Other Metrics */}
        {selectedMetric !== "revenue" &&
          selectedMetric !== "orders" &&
          selectedMetric !== "products" &&
          selectedMetric !== "users" &&
          activeMetric && (
            <MetricChart
              metric={activeMetric}
              period={selectedPeriod}
              onPeriodChange={setSelectedPeriod}
            />
          )}

        <p className="mt-6 text-center text-[10px] text-[#99918A] dark:text-[#806B58]">
          اطلاعات نمایش‌داده‌شده در این نسخه نمونه هستند و هنوز به API متصل نشده‌اند.
        </p>
      </div>
    </main>
  );
}
