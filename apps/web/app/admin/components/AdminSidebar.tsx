
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Coffee,
  Package,
  Layers,
  Tag,
  Hash,
  Image,
  ShoppingBag,
  Users,
  MessageSquare,
  Bell,
  TicketPercent,
  ChartNoAxesCombined,
  Settings,
  AlignRight,
  MessageCircleQuestion,
  Scale,
  ChevronDown,
  PanelRightClose,
  PanelRightOpen,
  X,
  type LucideIcon,
} from "lucide-react";

// ==========================================
// Types
// ==========================================

interface AdminSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface MenuItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

// ==========================================
// Navigation Groups
// ==========================================

const MENU_GROUPS: MenuGroup[] = [
  {
    title: "مدیریت فروشگاه",
    items: [
      {
        title: "محصولات",
        href: "/admin/products",
        icon: Package,
      },
      {
        title: "دسته‌بندی‌ها",
        href: "/admin/categories",
        icon: Layers,
      },
      {
        title: "برندها",
        href: "/admin/brands",
        icon: Tag,
      },
      {
        title: "برچسب‌ها",
        href: "/admin/tags",
        icon: Hash,
      },
      {
        title: "بنرها",
        href: "/admin/banners",
        icon: Image,
      },
    ],
  },
  {
    title: "فروش و مشتریان",
    items: [
      {
        title: "سفارشات",
        href: "/admin/orders",
        icon: ShoppingBag,
      },
      {
        title: "کاربران",
        href: "/admin/users",
        icon: Users,
      },
      {
        title: "نظرات",
        href: "/admin/reviews",
        icon: MessageSquare,
      },
      {
        title: "پشتیبانی و پیام‌ها",
        href: "/admin/support-chat",
        icon: Bell,
      },
    ],
  },
  {
    title: "بازاریابی و تحلیل",
    items: [
      {
        title: "کدهای تخفیف",
        href: "/admin/coupons",
        icon: TicketPercent,
      },
      {
        title: "آمار و تحلیل",
        href: "/admin/analytics",
        icon: ChartNoAxesCombined,
      },
    ],
  },
];

// ==========================================
// Settings Items
// ==========================================

const SETTINGS_ITEMS: MenuItem[] = [
  {
    title: "تنظیمات فوتر",
    href: "/admin/settings/footer",
    icon: AlignRight,
  },
  {
    title: "سوالات متداول",
    href: "/admin/settings/faq",
    icon: MessageCircleQuestion,
  },
  {
    title: "شرایط و قوانین",
    href: "/admin/settings/terms",
    icon: Scale,
  },
];

// ==========================================
// Admin Sidebar
// ==========================================

export function AdminSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const [settingsOpen, setSettingsOpen] = useState(
    pathname.startsWith("/admin/settings")
  );

  // ==========================================
  // Active Route
  // ==========================================

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isSettingsActive = pathname.startsWith("/admin/settings");

  // ==========================================
  // Open Settings Automatically
  // ==========================================

  useEffect(() => {
    if (isSettingsActive) {
      setSettingsOpen(true);
    }
  }, [isSettingsActive]);

  // ==========================================
  // Link Styles
  // ==========================================

  const linkClass = (active: boolean) => `
    relative
    flex items-center gap-3
    min-h-[44px]
    px-3
    rounded-xl
    text-sm font-bold
    border
    transition-all duration-200
    ${
      active
        ? `
          bg-[#E8D4BD]
          border-[#D8B995]
          text-[#754625]
          shadow-[0_2px_8px_rgba(115,75,40,0.07)]
          dark:bg-[#493021]
          dark:border-[#795239]
          dark:text-[#F0C69F]
          dark:shadow-[0_2px_10px_rgba(0,0,0,0.16)]
        `
        : `
          border-transparent
          text-[#725C4B]
          hover:bg-[#EBDDCA]
          hover:border-[#E5D1B9]
          hover:text-[#754625]
          dark:text-[#C6B3A2]
          dark:hover:bg-[#35241C]
          dark:hover:border-[#4C3326]
          dark:hover:text-[#F0C69F]
        `
    }
  `;

  // ==========================================
  // Render Navigation Link
  // ==========================================

  const renderLink = (item: MenuItem) => {
    const active = isActive(item.href);
    const Icon = item.icon;

    return (
      <Link
        key={item.href}
        href={item.href}
        title={collapsed ? item.title : undefined}
        onClick={onCloseMobile}
        aria-current={active ? "page" : undefined}
        className={`
          ${linkClass(active)}
          ${collapsed ? "lg:justify-center lg:px-0" : ""}
        `}
      >
        {active && (
          <span className="absolute right-0 top-2 bottom-2 w-[3px] rounded-l-full bg-[#B77A45] dark:bg-[#D49A68]" />
        )}

        <Icon className="w-[19px] h-[19px] shrink-0" />

        <span
          className={`
            truncate
            ${collapsed ? "lg:hidden" : ""}
          `}
        >
          {item.title}
        </span>
      </Link>
    );
  };

  return (
    <>
      {/* ====================================== */}
      {/* Mobile Backdrop */}
      {/* ====================================== */}

      {mobileOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={onCloseMobile}
          className="
            fixed inset-0 z-[60]
            bg-black/40
            backdrop-blur-[2px]
            lg:hidden
          "
        />
      )}

      {/* ====================================== */}
      {/* Sidebar */}
      {/* ====================================== */}

      <aside
        dir="rtl"
        className={`
          fixed right-0 top-0 z-[70]
          h-dvh w-[270px]

          bg-[#F4EBDD]
          dark:bg-[#241711]

          border-l
          border-[#E0C9AD]
          dark:border-[#493023]

          shadow-[4px_0_24px_rgba(105,72,42,0.06)]
          dark:shadow-[4px_0_28px_rgba(0,0,0,0.24)]

          flex flex-col
          transition-all duration-300 ease-in-out

          ${mobileOpen ? "translate-x-0" : "translate-x-full"}

          lg:translate-x-0
          lg:sticky
          lg:top-0
          lg:h-screen

          ${collapsed ? "lg:w-[76px]" : "lg:w-[260px]"}
        `}
      >
        {/* ====================================== */}
        {/* Sidebar Toggle Tab - Desktop */}
        {/* ====================================== */}

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={
            collapsed ? "باز کردن سایدبار" : "جمع کردن سایدبار"
          }
          title={
            collapsed ? "باز کردن سایدبار" : "جمع کردن سایدبار"
          }
          className="
            hidden lg:flex
            absolute
            left-[-28px]
            top-[38px]
            -translate-y-1/2
            z-20
            w-7 h-10
            items-center justify-center
            rounded-l-lg
            border
            border-r-0
            border-[#DCC2A4]
            bg-[#F4EBDD]
            shadow-md
            text-[#896A4F]
            hover:bg-[#EBDDCA]
            hover:text-[#A66E3F]
            dark:border-[#493023]
            dark:bg-[#352219]
            dark:text-[#C6B3A2]
            dark:hover:bg-[#493021]
            dark:hover:text-[#E9BC91]
            transition-all duration-200
          "
        >
          {collapsed ? (
            <PanelRightOpen className="w-4 h-4" />
          ) : (
            <PanelRightClose className="w-4 h-4" />
          )}
        </button>

        {/* ====================================== */}
        {/* Sidebar Brand Header */}
        {/* ====================================== */}

        <div
          className="
            relative
            h-[76px]
            shrink-0
            border-b
            border-[#DFC7A9]
            bg-[#EFE1CE]
            dark:border-[#493023]
            dark:bg-[#2B1D16]
          "
        >
          {/* Expanded Header */}

          <div
            className={`
              h-full
              items-center
              justify-between
              px-3
              ${collapsed ? "flex lg:hidden" : "flex"}
            `}
          >
            <Link
              href="/admin"
              onClick={onCloseMobile}
              aria-label="رفتن به داشبورد اصلی"
              className="
                group
                min-w-0
                flex-1
                flex items-center gap-3
                rounded-xl
                p-1
                hover:bg-[#E5D2BB]
                dark:hover:bg-[#3B291F]
                transition-colors
              "
            >
              <div
                className="
                  w-11 h-11
                  shrink-0
                  rounded-xl
                  bg-gradient-to-br
                  from-[#D9AD7F]
                  to-[#B77A45]
                  flex items-center justify-center
                  shadow-[0_3px_8px_rgba(133,83,43,0.18)]
                  group-hover:from-[#E1B98F]
                  group-hover:to-[#C68E58]
                  transition-all duration-200
                "
              >
                <Coffee
                  className="
                    w-7 h-7
                    text-white
                    transition-colors
                  "
                  strokeWidth={2}
                />
              </div>

              <div className="min-w-0">
                <span
                  className="
                    block
                    text-[15px]
                    font-black
                    text-[#3D2616]
                    dark:text-[#F4E6D8]
                    whitespace-nowrap
                    group-hover:text-[#A96F43]
                    dark:group-hover:text-[#E3B58D]
                    transition-colors
                  "
                >
                  پنل مدیریت نئو کافه
                </span>

                <span
                  className="
                    block
                    text-[10px]
                    font-medium
                    text-[#987B60]
                    dark:text-[#A88D78]
                    mt-1
                  "
                >
                  مدیریت فروشگاه
                </span>
              </div>
            </Link>

            {/* Mobile Close Button */}

            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="بستن منو"
              className="
                lg:hidden
                w-9 h-9
                shrink-0
                flex items-center justify-center
                rounded-lg
                text-[#896A4F]
                hover:bg-[#E5D2BB]
                dark:text-[#C6B3A2]
                dark:hover:bg-[#3B291F]
                transition-colors
              "
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ====================================== */}
          {/* Collapsed Header - Desktop */}
          {/* ====================================== */}

          {collapsed && (
            <div className="hidden lg:block relative h-full w-full">

              {/* Coffee Icon - Exact Center */}

              <Link
                href="/admin"
                title="پنل مدیریت نئو کافه"
                aria-label="رفتن به داشبورد اصلی"
                className="
                  absolute
                  left-1/2 top-1/2
                  -translate-x-1/2 -translate-y-1/2
                  w-10 h-10
                  rounded-xl
                  bg-gradient-to-br
                  from-[#D9AD7F]
                  to-[#B77A45]
                  flex items-center justify-center
                  shadow-[0_3px_8px_rgba(133,83,43,0.18)]
                  hover:from-[#E1B98F]
                  hover:to-[#C68E58]
                  transition-all duration-200
                "
              >
                <Coffee
                  className="w-6 h-6 text-white"
                  strokeWidth={2}
                />
              </Link>
            </div>
          )}
        </div>

        {/* ====================================== */}
        {/* Navigation */}
        {/* ====================================== */}

        <nav
          className="
            flex-1
            overflow-y-auto
            overflow-x-hidden
            px-3 py-5
            space-y-6
            scrollbar-thin
            scrollbar-thumb-[#D6BDA0]
            dark:scrollbar-thumb-[#60412D]
          "
        >
          {/* Main Menu Groups */}

          {MENU_GROUPS.map((group) => {
            const groupActive = group.items.some((item) =>
              isActive(item.href)
            );

            return (
              <div key={group.title}>
                {/* Group Title */}

                <div
                  className={`
                    px-3
                    mb-2
                    text-[10px]
                    font-black
                    tracking-wide
                    whitespace-nowrap

                    ${
                      groupActive
                        ? "text-[#95613B] dark:text-[#D29B6C]"
                        : "text-[#A18A73] dark:text-[#927967]"
                    }

                    ${collapsed ? "lg:hidden" : ""}
                  `}
                >
                  {group.title}
                </div>

                {/* Group Links */}

                <div className="space-y-1">
                  {group.items.map(renderLink)}
                </div>

                {/* Collapsed Separator */}

                {collapsed && (
                  <div
                    className="
                      hidden lg:block
                      h-px
                      bg-[#DDC6AA]
                      dark:bg-[#493023]
                      mt-4
                    "
                  />
                )}
              </div>
            );
          })}

          {/* ====================================== */}
          {/* Settings */}
          {/* ====================================== */}

          <div>
            <button
              type="button"
              title={collapsed ? "تنظیمات سایت" : undefined}
              onClick={() => {
                if (collapsed) {
                  onToggleCollapse();
                  setSettingsOpen(true);
                } else {
                  setSettingsOpen((prev) => !prev);
                }
              }}
              aria-expanded={settingsOpen}
              className={`
                ${linkClass(isSettingsActive)}
                w-full
                ${collapsed ? "lg:justify-center lg:px-0" : ""}
              `}
            >
              <Settings className="w-[19px] h-[19px] shrink-0" />

              <span
                className={`
                  ${collapsed ? "lg:hidden" : "flex-1 text-right"}
                `}
              >
                تنظیمات سایت
              </span>

              {!collapsed && (
                <ChevronDown
                  className={`
                    w-4 h-4
                    transition-transform duration-200
                    ${settingsOpen ? "rotate-180" : ""}
                  `}
                />
              )}
            </button>

            {/* Settings Submenu */}

            {settingsOpen && (
              <div
                className={`
                  mt-1
                  space-y-1
                  ${collapsed ? "lg:hidden" : "pr-4"}
                `}
              >
                {SETTINGS_ITEMS.map(renderLink)}
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}
