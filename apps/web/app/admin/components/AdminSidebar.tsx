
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
    transition-all duration-200
    ${
      active
        ? `
          bg-[#C68E58]/15
          text-[#9A633B]
          dark:bg-[#C68E58]/20
          dark:text-[#E2B58F]
        `
        : `
          text-[#725C4B]
          hover:bg-[#C68E58]/10
          hover:text-[#9A633B]
          dark:text-[#C7B5A5]
          dark:hover:bg-white/5
          dark:hover:text-[#E2B58F]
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
          <span className="absolute right-0 top-2 bottom-2 w-[3px] rounded-l-full bg-[#C68E58]" />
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
          bg-[#FFFCF8]
          dark:bg-[#1A0F0C]
          border-l
          border-[#E3C3A4]/60
          dark:border-[#3c2317]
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
        {/* Sidebar Brand Header */}
        {/* ====================================== */}

        <div
          className="
            relative
            h-[76px]
            shrink-0
            border-b
            border-[#E3C3A4]/50
            dark:border-[#3c2317]
            overflow-visible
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
                hover:bg-[#C68E58]/10
                transition-colors
              "
            >
              <div
                className="
                  w-11 h-11
                  shrink-0
                  rounded-xl
                  bg-[#C68E58]/15
                  flex items-center justify-center
                  group-hover:bg-[#C68E58]/25
                  transition-colors
                "
              >
                <Coffee
                  className="
                    w-7 h-7
                    text-[#C68E58]
                    group-hover:text-[#A96F43]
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
                    dark:text-white
                    whitespace-nowrap
                    group-hover:text-[#A96F43]
                    dark:group-hover:text-[#D9A477]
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
                    text-[#A18B78]
                    dark:text-[#9B8879]
                    mt-1
                  "
                >
                  مدیریت فروشگاه
                </span>
              </div>
            </Link>

            {/* Collapse Button */}

            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="جمع کردن سایدبار"
              title="جمع کردن سایدبار"
              className="
                hidden lg:flex
                w-9 h-9
                shrink-0
                items-center justify-center
                rounded-lg
                text-[#8C7A6B]
                hover:bg-[#C68E58]/10
                hover:text-[#C68E58]
                dark:text-[#C7B5A5]
                dark:hover:bg-white/5
                transition-colors
              "
            >
              <PanelRightClose className="w-5 h-5" />
            </button>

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
                text-[#8C7A6B]
                hover:bg-[#C68E58]/10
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
            <div className="hidden lg:block relative h-full w-full overflow-visible">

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
                  bg-[#C68E58]/15
                  flex items-center justify-center
                  hover:bg-[#C68E58]/25
                  transition-colors
                "
              >
                <Coffee
                  className="w-6 h-6 text-[#C68E58]"
                  strokeWidth={2}
                />
              </Link>

              {/* Expand Button - Aligned With Sidebar Left Border */}

              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="باز کردن سایدبار"
                title="باز کردن سایدبار"
                className="
                  absolute
                  left-[-28px]
                  top-1/2
                  -translate-y-1/2
                  z-20
                  w-7 h-9
                  flex items-center justify-center
                  rounded-l-lg
                  border
                  border-r-0
                  border-[#E3C3A4]
                  bg-[#FFFCF8]
                  shadow-md
                  text-[#8C7A6B]
                  hover:bg-[#C68E58]/15
                  hover:text-[#C68E58]
                  dark:border-[#493023]
                  dark:bg-[#2B1D18]
                  dark:text-[#C7B5A5]
                  dark:hover:bg-white/10
                  transition-colors
                "
              >
                <PanelRightOpen className="w-4 h-4" />
              </button>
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
            scrollbar-thumb-[#E3C3A4]
            dark:scrollbar-thumb-[#493023]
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
                        ? "text-[#9A633B] dark:text-[#C68E58]"
                        : "text-[#A18B78] dark:text-[#806B5D]"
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
                      bg-[#E3C3A4]/50
                      dark:bg-[#3c2317]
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
