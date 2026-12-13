
"use client";

import Link from "next/link";
import {
  PackagePlus,
  TicketPercent,
  ImagePlus,
  MessagesSquare,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: string;
  iconBg: string;
  iconHover: string;
  iconBgHover: string;
  iconGlow: string;
  borderHover: string;
  shadowHover: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    id: "product",
    title: "افزودن محصول",
    description: "ثبت محصول جدید در فروشگاه",
    href: "/admin/products/edit",
    icon: PackagePlus,
    accent: "text-[#2563EB] dark:text-[#60A5FA]",
    iconBg: "bg-[#D6E8FF] dark:bg-[#244B78]",
    iconHover: "group-hover:text-[#1D4ED8] dark:group-hover:text-[#BFDBFE]",
    iconBgHover: "group-hover:bg-[#BBD9FF] dark:group-hover:bg-[#3478BD]",
    iconGlow: "group-hover:shadow-[0_0_14px_rgba(59,130,246,0.22)]",
    borderHover: "hover:border-[#60A5FA]/60",
    shadowHover: "hover:shadow-[#60A5FA]/10",
  },
  {
    id: "coupon",
    title: "ساخت کد تخفیف",
    description: "ایجاد کد تخفیف جدید",
    href: "/admin/coupons#coupon-generator",
    icon: TicketPercent,
    accent: "text-[#B77908] dark:text-[#FFD15C]",
    iconBg: "bg-[#FFE9A3] dark:bg-[#57421C]",
    iconHover: "group-hover:text-[#946000] dark:group-hover:text-[#FFE49A]",
    iconBgHover: "group-hover:bg-[#FFDA70] dark:group-hover:bg-[#80601F]",
    iconGlow: "group-hover:shadow-[0_0_14px_rgba(245,190,45,0.22)]",
    borderHover: "hover:border-[#E5A92D]/60",
    shadowHover: "hover:shadow-[#E5A92D]/10",
  },
  {
    id: "banner",
    title: "افزودن بنر",
    description: "ثبت بنر تبلیغاتی جدید",
    href: "/admin/banners?section=main_slideshow",
    icon: ImagePlus,
    accent: "text-[#7C3AED] dark:text-[#C4A5FF]",
    iconBg: "bg-[#E4D5FF] dark:bg-[#45316F]",
    iconHover: "group-hover:text-[#6D28D9] dark:group-hover:text-[#E0D0FF]",
    iconBgHover: "group-hover:bg-[#D1B8FF] dark:group-hover:bg-[#6846A5]",
    iconGlow: "group-hover:shadow-[0_0_14px_rgba(139,92,246,0.22)]",
    borderHover: "hover:border-[#A78BFA]/60",
    shadowHover: "hover:shadow-[#A78BFA]/10",
  },
  {
    id: "support",
    title: "پیام‌های پشتیبانی",
    description: "بررسی و پاسخ به پیام‌ها",
    href: "/admin/support-chat",
    icon: MessagesSquare,
    accent: "text-[#0F9F91] dark:text-[#4DE0C5]",
    iconBg: "bg-[#B8F3E7] dark:bg-[#20594F]",
    iconHover: "group-hover:text-[#087F73] dark:group-hover:text-[#A7F3E5]",
    iconBgHover: "group-hover:bg-[#91EBDD] dark:group-hover:bg-[#287568]",
    iconGlow: "group-hover:shadow-[0_0_14px_rgba(45,212,191,0.22)]",
    borderHover: "hover:border-[#2FAF9B]/60",
    shadowHover: "hover:shadow-[#2FAF9B]/10",
  },
];

export function DashboardQuickLinks() {
  return (
    <section dir="rtl" className="space-y-5">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <span className="w-1.5 h-6 rounded-full bg-[#C68E58]" />

        <div>
          <h2 className="text-xl font-black text-[#4A3022] dark:text-[#EAE0D5]">
            عملیات سریع
          </h2>

          <p className="text-xs font-medium text-[#9A8878] dark:text-[#A99585] mt-1">
            دسترسی مستقیم به کارهای پرکاربرد مدیریت فروشگاه
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.id}
              href={action.href}
              className={`
                group relative flex items-center gap-4
                min-w-0 p-4 sm:p-5
                rounded-2xl

                bg-[#FCF9F5] dark:bg-[#24150E]

                border border-[#E3C3A4]/50 dark:border-[#493024]

                shadow-[0_3px_16px_rgba(198,142,88,0.04)]
                dark:shadow-[0_4px_16px_rgba(0,0,0,0.12)]

                hover:bg-white dark:hover:bg-[#2B1A11]
                hover:shadow-lg
                ${action.borderHover}
                ${action.shadowHover}

                transition-all duration-300
                hover:-translate-y-1
              `}
            >
              {/* Icon */}
              <div
                className={`
                  flex items-center justify-center shrink-0
                  w-12 h-12 rounded-xl

                  ${action.iconBg}
                  ${action.accent}

                  ${action.iconBgHover}
                  ${action.iconHover}
                  ${action.iconGlow}

                  shadow-[0_0_0px_transparent]
                  transition-all duration-300
                  group-hover:scale-110
                `}
              >
                <Icon
                  className="w-[22px] h-[22px]"
                  strokeWidth={2}
                />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h3
                  className="
                    text-sm font-extrabold
                    text-[#4A3022] dark:text-[#F0E3D8]
                    group-hover:text-[#A96F43]
                    dark:group-hover:text-[#E5B98F]
                    transition-colors
                    truncate
                  "
                >
                  {action.title}
                </h3>

                <p
                  className="
                    text-[11px] font-medium
                    text-[#9A8878] dark:text-[#A99585]
                    mt-1.5 leading-5
                    line-clamp-2
                    whitespace-normal
                  "
                >
                  {action.description}
                </p>
              </div>

              {/* Arrow */}
              <div
                className="
                  flex items-center justify-center shrink-0
                  w-7 h-7 rounded-lg
                  text-[#B69A80] dark:text-[#8D705D]
                  group-hover:text-[#A96F43]
                  dark:group-hover:text-[#D9A477]
                  group-hover:-translate-x-1
                  transition-all duration-300
                "
              >
                <ArrowLeft className="w-4 h-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
