
import {
  CalendarDays,
  ChevronDown,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

import {
  ORDER_STATUSES,
  ORDERS_PERIODS,
  ORDER_STATUS_STYLES,
} from "../../data/ordersMockData";

import type {
  OrderStatus,
  OrdersPeriod,
} from "../../data/ordersMockData";

interface Props {
  period: OrdersPeriod;
  status: OrderStatus;
  onPeriodChange: (period: OrdersPeriod) => void;
  onStatusChange: (status: OrderStatus) => void;
  title?: string;
  description?: string;
}

const STATUS_ICONS: Record<OrderStatus, LucideIcon> = {
  current: Clock,
  delivered: CheckCircle,
  cancelled: XCircle,
  returned: RotateCcw,
};

export default function OrdersHeader({
  period,
  status,
  onPeriodChange,
  onStatusChange,
  title,
  description,
}: Props) {
  const statusStyle = ORDER_STATUS_STYLES[status];
  const StatusIcon = STATUS_ICONS[status];

  return (
    <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${statusStyle.color}, ${statusStyle.lightColor})`,
            boxShadow: `0 8px 20px ${statusStyle.shadow}`,
          }}
        >
          <ShoppingBag size={23} />
        </div>

        <div>
          <h2 className="text-xl font-black tracking-tight text-[#292D33] dark:text-[#F1E8DF]">
            {title ?? "تحلیل سفارشات"}
          </h2>

          <p className="mt-1.5 text-xs text-[#8D8984] dark:text-[#AA9A8D]">
            {description ?? "بررسی وضعیت و روند سفارشات فروشگاه"}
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
            aria-label="بازه زمانی سفارشات"
            value={period}
            onChange={(event) =>
              onPeriodChange(event.target.value as OrdersPeriod)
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
            {ORDERS_PERIODS.map((item) => (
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

        {/* Status Filter */}
        <div className="relative min-w-0 sm:w-48">
          <StatusIcon
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 z-10 -translate-y-1/2"
            style={{ color: statusStyle.color }}
          />

          <select
            aria-label="وضعیت سفارشات"
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as OrderStatus)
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
            {ORDER_STATUSES.map((item) => (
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
