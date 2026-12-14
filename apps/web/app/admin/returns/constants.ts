
import {
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";

import type {
  ReturnRequestStatus,
  ReturnSortType,
  ReturnStatusFilter,
} from "./types";

export const RETURN_STATUS_CONFIG: Record<
  ReturnRequestStatus,
  {
    label: string;
    icon: typeof Clock;
    className: string;
  }
> = {
  pending: {
    label: "در انتظار بررسی",
    icon: Clock,
    className:
      "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/20",
  },
  approved: {
    label: "تأیید شده",
    icon: CheckCircle2,
    className:
      "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20",
  },
  rejected: {
    label: "رد شده",
    icon: XCircle,
    className:
      "text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-500/10 dark:border-rose-500/20",
  },
};

export const RETURN_STATUS_OPTIONS: {
  label: string;
  value: ReturnStatusFilter;
}[] = [
  { label: "همه درخواست‌ها", value: "all" },
  { label: "در انتظار بررسی", value: "pending" },
  { label: "تأیید شده", value: "approved" },
  { label: "رد شده", value: "rejected" },
];

export const RETURN_SORT_OPTIONS: {
  label: string;
  value: ReturnSortType;
}[] = [
  { label: "جدیدترین", value: "newest" },
  { label: "قدیمی‌ترین", value: "oldest" },
];

export const RETURN_STATS_CONFIG = [
  {
    id: "total",
    title: "کل درخواست‌ها",
    icon: RotateCcw,
    color: "#B77A45",
    lightBg: "#F5EBDD",
    darkBg: "#352116",
  },
  {
    id: "pending",
    title: "در انتظار بررسی",
    icon: Clock,
    color: "#D69A32",
    lightBg: "#FBF1DB",
    darkBg: "#3A2B17",
  },
  {
    id: "approved",
    title: "تأیید شده",
    icon: CheckCircle2,
    color: "#10A36C",
    lightBg: "#E2F4EB",
    darkBg: "#173629",
  },
  {
    id: "rejected",
    title: "رد شده",
    icon: XCircle,
    color: "#E05252",
    lightBg: "#FCE8E8",
    darkBg: "#3B2020",
  },
] as const;
