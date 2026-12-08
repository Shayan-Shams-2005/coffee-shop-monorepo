
import {
  CalendarDays,
  ChevronDown,
  UserRoundPlus,
  Activity,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import {
  USERS_PERIODS,
  USER_METRICS,
  USER_METRIC_STYLES,
} from "../../data/usersMockData";

import type {
  UsersPeriod,
  UserMetric,
} from "../../data/usersMockData";

interface Props {
  period: UsersPeriod;
  metric: UserMetric;
  onPeriodChange: (period: UsersPeriod) => void;
  onMetricChange: (metric: UserMetric) => void;
  title?: string;
  description?: string;
}

const METRIC_ICONS: Record<UserMetric, LucideIcon> = {
  registered: UserRoundPlus,
  online: Activity,
};

export default function UsersHeader({
  period,
  metric,
  onPeriodChange,
  onMetricChange,
  title,
  description,
}: Props) {
  const metricStyle = USER_METRIC_STYLES[metric];
  const MetricIcon = METRIC_ICONS[metric];

  return (
    <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${metricStyle.color}, ${metricStyle.lightColor})`,
            boxShadow: `0 8px 20px ${metricStyle.shadow}`,
          }}
        >
          <UsersRound size={23} />
        </div>

        <div>
          <h2 className="text-xl font-black tracking-tight text-[#292D33] dark:text-[#F1E8DF]">
            {title ?? "تحلیل کاربران"}
          </h2>

          <p className="mt-1.5 text-xs text-[#8D8984] dark:text-[#AA9A8D]">
            {description ?? "بررسی وضعیت ثبت‌نام و فعالیت کاربران فروشگاه"}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:w-auto">
        {/* Period Filter */}
        <div className="relative min-w-0 sm:w-48">
          <CalendarDays
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 z-10 -translate-y-1/2 text-emerald-600 dark:text-emerald-400"
          />

          <select
            aria-label="بازه زمانی کاربران"
            value={period}
            onChange={(event) =>
              onPeriodChange(event.target.value as UsersPeriod)
            }
            className="
              h-11 w-full cursor-pointer appearance-none rounded-xl
              border border-[#E4EAE5]
              bg-[#F9F3EC] pr-10 pl-10
              text-xs font-bold text-[#76563F]
              shadow-sm outline-none transition
              hover:border-emerald-300
              focus:border-emerald-500
              focus:ring-4 focus:ring-emerald-500/10

              [&>option]:bg-[#F9F3EC]
              [&>option]:text-[#76563F]

              dark:border-[#443126]
              dark:bg-[#241811]
              dark:text-[#E8D8C8]
              dark:hover:border-emerald-800
              dark:[&>option]:bg-[#321F15]
              dark:[&>option]:text-[#E0C7AE]
            "
          >
            {USERS_PERIODS.map((item) => (
              <option
                key={item.id}
                value={item.id}
                className="bg-[#F9F3EC] text-[#76563F] dark:bg-[#321F15] dark:text-[#E0C7AE]"
              >
                {item.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#99918A]"
          />
        </div>

        {/* User Metric Filter */}
        <div className="relative min-w-0 sm:w-48">
          <MetricIcon
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 z-10 -translate-y-1/2"
            style={{ color: metricStyle.color }}
          />

          <select
            aria-label="نوع آمار کاربران"
            value={metric}
            onChange={(event) =>
              onMetricChange(event.target.value as UserMetric)
            }
            className="
              h-11 w-full cursor-pointer appearance-none rounded-xl
              border border-[#E4EAE5]
              bg-[#F9F3EC] pr-10 pl-10
              text-xs font-bold text-[#76563F]
              shadow-sm outline-none transition
              hover:border-emerald-300
              focus:border-emerald-500
              focus:ring-4 focus:ring-emerald-500/10

              [&>option]:bg-[#F9F3EC]
              [&>option]:text-[#76563F]

              dark:border-[#443126]
              dark:bg-[#241811]
              dark:text-[#E8D8C8]
              dark:hover:border-emerald-800
              dark:[&>option]:bg-[#321F15]
              dark:[&>option]:text-[#E0C7AE]
            "
          >
            {USER_METRICS.map((item) => (
              <option
                key={item.id}
                value={item.id}
                className="bg-[#F9F3EC] text-[#76563F] dark:bg-[#321F15] dark:text-[#E0C7AE]"
              >
                {item.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#99918A]"
          />
        </div>
      </div>
    </div>
  );
}
