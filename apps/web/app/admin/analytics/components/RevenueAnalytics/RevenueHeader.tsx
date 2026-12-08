
import { DollarSign } from "lucide-react";

interface Props {
  title?: string;
  description?: string;
}

export default function RevenueHeader({
  title,
  description,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-600/20">
        <DollarSign size={23} strokeWidth={2.3} />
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
  );
}
