
import {
  ShoppingBag,
  TrendingUp,
  ChartNoAxesCombined,
} from "lucide-react";

import {
  ORDER_STATUS_STYLES,
} from "../../data/ordersMockData";

import type {
  OrderPoint,
  OrderStatus,
} from "../../data/ordersMockData";

interface Props {
  points: OrderPoint[];
  status: OrderStatus;
}

const numberFormatter = new Intl.NumberFormat("fa-IR");

export default function OrdersSummary({
  points,
  status,
}: Props) {
  const style = ORDER_STATUS_STYLES[status];

  const values = points.map((point) => point.counts[status]);

  const total = values.reduce((sum, value) => sum + value, 0);

  const peak = values.length
    ? Math.max(...values)
    : 0;

  const average = values.length
    ? total / values.length
    : 0;

  const cards = [
    {
      title: "مجموع سفارشات",
      value: total,
      description: "مجموع در بازه انتخاب‌شده",
      icon: ShoppingBag,
      color: style.color,
      background: style.background,
    },
    {
      title: "بیشترین سفارش",
      value: peak,
      description: "بیشترین تعداد در یک نقطه",
      icon: TrendingUp,
      color: style.color,
      background: style.background,
    },
    {
      title: "میانگین سفارشات",
      value: average,
      description: "میانگین تعداد در هر نقطه",
      icon: ChartNoAxesCombined,
      color: style.color,
      background: style.background,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="
              relative overflow-hidden rounded-2xl
              border border-[#E8E1D9] bg-[#FFFCF8]
              p-4 shadow-sm transition-all duration-300
              hover:-translate-y-0.5 hover:shadow-md
              dark:border-[#493326] dark:bg-[#24150F]
            "
          >
            <div
              className="absolute right-0 top-0 h-[3px] w-1/3"
              style={{ backgroundColor: card.color }}
            />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#9A8A7B] dark:text-[#A98D75]">
                  {card.title}
                </p>

                <p className="mt-3 text-2xl font-black tabular-nums text-[#493326] dark:text-[#F1E2D1]">
                  {numberFormatter.format(
                    Number(card.value.toFixed(1))
                  )}
                </p>

                <p className="mt-1.5 text-[10px] text-[#A48C76] dark:text-[#A98D75]">
                  {card.description}
                </p>
              </div>

              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  color: card.color,
                  backgroundColor: card.background,
                }}
              >
                <Icon size={20} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
