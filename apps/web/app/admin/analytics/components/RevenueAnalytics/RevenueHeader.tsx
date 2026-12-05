
import {
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
} from "lucide-react";

import { REVENUE_PERIODS } from "../../data/revenueMockData";
import type { RevenuePeriod } from "../../data/revenueMockData";

interface Props {
  period: RevenuePeriod;
  onPeriodChange: (period: RevenuePeriod) => void;
  title?: string;
  description?: string;
}

export default function RevenueHeader({
  period,
  onPeriodChange,
  title,
  description,
}: Props) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-600/20">
          <ChartNoAxesCombined size={23} />
        </div>

        <div>
          <h2 className="text-xl font-black tracking-tight text-[#292D33] dark:text-[#F1E8DF]">
            {title ?? "تحلیل درآمد"}
          </h2>

          <p className="mt-1.5 text-xs text-[#8D8984] dark:text-[#AA9A8D]">
            {description ?? "بررسی عملکرد مالی و تغییرات درآمد فروشگاه"}
          </p>
        </div>
      </div>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <span className="hidden whitespace-nowrap text-xs font-medium text-[#99918A] sm:block">
          نمایش بازه
        </span>

        <div className="relative w-full sm:w-52">
          <CalendarDays
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 z-10 -translate-y-1/2 text-emerald-600 dark:text-emerald-400"
          />

          <select
            value={period}
            onChange={(event) =>
              onPeriodChange(event.target.value as RevenuePeriod)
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
            {REVENUE_PERIODS.map((item) => (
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
