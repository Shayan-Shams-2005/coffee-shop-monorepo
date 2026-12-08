
"use client";

import { useMemo, useState } from "react";

import ProductsHeader from "./ProductsHeader";
import ProductsSummary from "./ProductsSummary";
import ProductsChart from "./ProductsChart";
import ProductsDetails from "./ProductsDetails";

import {
  PRODUCTS_PERIOD_DATA,
} from "../../data/productsMockData";

import type {
  ProductStatus,
  ProductsPeriod,
} from "../../data/productsMockData";

export default function ProductsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState<ProductsPeriod>("month");

  const [selectedStatus, setSelectedStatus] =
    useState<ProductStatus>("all");

  const [selectedPointIndex, setSelectedPointIndex] =
    useState<number | null>(0);

  const periodData = PRODUCTS_PERIOD_DATA[selectedPeriod];
  const points = periodData.points;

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

  const handlePeriodChange = (period: ProductsPeriod) => {
    setSelectedPeriod(period);
    setSelectedPointIndex(0);
  };

  const handleStatusChange = (status: ProductStatus) => {
    setSelectedStatus(status);
    setSelectedPointIndex(0);
  };

  return (
    <section className="mt-8 space-y-5">
      {/* Header */}
      <ProductsHeader
        period={selectedPeriod}
        status={selectedStatus}
        onPeriodChange={handlePeriodChange}
        onStatusChange={handleStatusChange}
      />

      {/* Summary */}
      <ProductsSummary
        points={points}
        status={selectedStatus}
      />

      {/* Chart and Details */}
      <div className="overflow-hidden rounded-2xl border border-[#E8E1D9] bg-white shadow-[0_5px_25px_rgba(30,40,30,0.035)] dark:border-[#493326] dark:bg-[#211C17]">
        <ProductsChart
          points={points}
          status={selectedStatus}
          selectedIndex={selectedPointIndex}
          onSelect={setSelectedPointIndex}
        />

        {selectedPoint && (
          <ProductsDetails
            point={selectedPoint}
            index={selectedPointIndex ?? 0}
            totalPoints={points.length}
            peakIndex={peakIndex}
            status={selectedStatus}
          />
        )}
      </div>
    </section>
  );
}
