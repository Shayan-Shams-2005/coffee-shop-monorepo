
"use client";

import {
  Package,
} from "lucide-react";

interface Props {
  title?: string;
  description?: string;
}

export default function ProductsHeader({
  title,
  description,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#29200D] shadow-lg"
        style={{
          background: "linear-gradient(135deg, #F4B91E, #FFD65A)",
          boxShadow: "0 8px 20px rgba(244,185,30,0.28)",
        }}
      >
        <Package size={23} strokeWidth={2.2} />
      </div>

      <div>
        <h2 className="text-xl font-black tracking-tight text-[#292D33] dark:text-[#F1E8DF]">
          {title ?? "تحلیل محصولات"}
        </h2>

        <p className="mt-1.5 text-xs text-[#8D8984] dark:text-[#AA9A8D]">
          {description ?? "بررسی وضعیت و عملکرد محصولات فروشگاه"}
        </p>
      </div>
    </div>
  );
}
