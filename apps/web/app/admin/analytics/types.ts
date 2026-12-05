
export type MetricId = "revenue" | "orders" | "users" | "products";
export type PeriodId = "week" | "month" | "year";

export interface MetricData {
  id: MetricId;
  title: string;
  description: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ElementType;
  color: string;
  lightColor: string;
  values: Record<PeriodId, number[]>;
}
