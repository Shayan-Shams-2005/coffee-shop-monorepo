
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Eye,
  ShoppingBag,
  CalendarDays,
  UserRound,
  Wallet,
  Clock3,
  Truck,
  CheckCircle2,
  Ban,
} from "lucide-react";

import { RECENT_ORDERS_DATA } from "../constants";
import { OrderDetailsModal } from "../orders/components/OrderDetailsModal";
import type { Order, OrderStatus } from "../orders/types";

const CUSTOMER_AVATARS = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/52.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/15.jpg",
  "https://randomuser.me/api/portraits/women/47.jpg",
];

const DEFAULT_AVATAR =
  "https://randomuser.me/api/portraits/men/32.jpg";

const FALLBACK_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop";

const MOCK_PRODUCTS = [
  {
    name: "دانه قهوه عربیکا اتیوپی",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=300&h=300&fit=crop",
  },
  {
    name: "قهوه اسپرسو ترکیبی",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop",
  },
  {
    name: "فرنچ پرس شیشه‌ای",
    image:
      "https://images.unsplash.com/photo-1517256673644-36ad11246d21?w=300&h=300&fit=crop",
  },
  {
    name: "ماگ سرامیکی قهوه",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&h=300&fit=crop",
  },
  {
    name: "موکاپات استیل",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
  },
  {
    name: "قهوه ساز دمی",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=300&fit=crop",
  },
];

type OrderItemWithImage = Order["items"][number] & {
  image?: string;
};

type OrderWithMockDetails = Omit<Order, "items"> & {
  customerAvatar: string;
  items: OrderItemWithImage[];
};

const persianToEnglish = (value: string) =>
  value.replace(/[۰-۹]/g, (digit) =>
    "۰۱۲۳۴۵۶۷۸۹".indexOf(digit).toString()
  );

// تبدیل وضعیت متنی اولیه به وضعیت استاندارد
const getStatusFromLabel = (status: string): OrderStatus => {
  if (
    status.includes("پرداخت") ||
    status.includes("پردازش")
  ) {
    return "processing";
  }

  if (status.includes("ارسال")) {
    return "shipped";
  }

  if (status.includes("تحویل")) {
    return "delivered";
  }

  if (
    status.includes("مرجوعی") ||
    status.includes("لغو")
  ) {
    return "cancelled";
  }

  return "pending";
};

// عنوان فارسی وضعیت
const getStatusLabel = (status: OrderStatus) => {
  const labels: Record<OrderStatus, string> = {
    pending: "در انتظار پرداخت",
    processing: "درحال پردازش",
    shipped: "ارسال شده",
    delivered: "تحویل داده شد",
    cancelled: "لغو شده",
  };

  return labels[status];
};

// رنگ و آیکون متناسب با وضعیت سفارش
const getStatusStyle = (status: OrderStatus) => {
  const styles: Record<
    OrderStatus,
    {
      color: string;
      icon: typeof ShoppingBag;
    }
  > = {
    pending: {
      color:
        "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20",
      icon: Clock3,
    },

    processing: {
      color:
        "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
      icon: Clock3,
    },

    shipped: {
      color:
        "bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20",
      icon: Truck,
    },

    delivered: {
      color:
        "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
      icon: CheckCircle2,
    },

    cancelled: {
      color:
        "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20",
      icon: Ban,
    },
  };

  return styles[status];
};

export function DashboardRecentOrders() {
  const [selectedOrder, setSelectedOrder] =
    useState<OrderWithMockDetails | null>(null);

  // ذخیره وضعیت سفارش‌هایی که تغییر کرده‌اند
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, OrderStatus>
  >({});

  // دریافت وضعیت فعلی سفارش
  const getCurrentOrderStatus = (
    orderId: string,
    originalStatus: string
  ): OrderStatus => {
    return (
      statusOverrides[orderId] ??
      getStatusFromLabel(originalStatus)
    );
  };

  // دریافت تغییر وضعیت از مودال
  const handleStatusChange = (
    orderId: string,
    newStatus: OrderStatus
  ) => {
    setStatusOverrides((previous) => ({
      ...previous,
      [orderId]: newStatus,
    }));

    setSelectedOrder((previous) => {
      if (!previous || previous.id !== orderId) {
        return previous;
      }

      return {
        ...previous,
        status: newStatus,
      };
    });
  };

  // باز کردن جزئیات سفارش
  const handleViewDetails = (
    recentOrder: (typeof RECENT_ORDERS_DATA)[number],
    index: number
  ) => {
    const status = getCurrentOrderStatus(
      recentOrder.id,
      recentOrder.status
    );

    const numericTotal =
      parseInt(
        persianToEnglish(recentOrder.total).replace(/\D/g, ""),
        10
      ) || 0;

    const numericId =
      parseInt(recentOrder.id.replace(/\D/g, ""), 10) ||
      index + 1;

    const productCount = index % 2 === 0 ? 4 : 5;

    const selectedProducts = Array.from(
      { length: productCount },
      (_, productIndex) =>
        MOCK_PRODUCTS[
          (index + productIndex) % MOCK_PRODUCTS.length
        ] ?? {
          name: "محصول قهوه",
          image: FALLBACK_PRODUCT_IMAGE,
        }
    );

    const weights = selectedProducts.map(
      (_, productIndex) => productIndex + 2
    );

    const totalWeight = weights.reduce(
      (sum, weight) => sum + weight,
      0
    );

    let remainingAmount = numericTotal;

    const items: OrderItemWithImage[] = selectedProducts.map(
      (product, productIndex) => {
        const isLast =
          productIndex === selectedProducts.length - 1;

        const weight = weights[productIndex] ?? 0;

        const price = isLast
          ? remainingAmount
          : Math.floor(
              (numericTotal * weight) / totalWeight
            );

        remainingAmount -= price;

        return {
          id: `${numericId}-${productIndex + 1}`,
          name: product.name,
          image: product.image,
          price,
          quantity: 1,
        };
      }
    );

    const fullOrder: OrderWithMockDetails = {
      id: recentOrder.id,
      numericId,
      customerName: recentOrder.customer,
      customerAvatar:
        CUSTOMER_AVATARS[
          index % CUSTOMER_AVATARS.length
        ] ?? DEFAULT_AVATAR,
      date: new Date().toISOString(),
      status,
      totalAmount: numericTotal,
      phone: "09123456789",
      address:
        "تهران، خیابان ولیعصر، خیابان نمونه، پلاک ۲۵",
      items,
    };

    setSelectedOrder(fullOrder);
  };

  return (
    <section dir="rtl" className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 rounded-full bg-[#C68E58]" />

          <div>
            <h2 className="text-xl font-black text-[#4A3022] dark:text-[#EAE0D5]">
              آخرین سفارشات
            </h2>

            <p className="text-xs font-medium text-[#9A8878] dark:text-[#A99585] mt-1">
              جدیدترین سفارش‌های ثبت‌شده در فروشگاه
            </p>
          </div>
        </div>

        <Link
          href="/admin/orders"
          className="
            inline-flex items-center gap-1.5
            px-3.5 py-2 rounded-xl
            text-sm font-bold
            text-[#A96F43] dark:text-[#D9A477]
            bg-[#F5EBDD] dark:bg-[#352116]
            hover:bg-[#EEDCC6] dark:hover:bg-[#442B1B]
            transition-all duration-300 group
          "
        >
          مشاهده همه
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
        </Link>
      </div>

      {/* Orders Table */}
      <div
        className="
          overflow-hidden rounded-[1.5rem]
          bg-[#FCF9F5] dark:bg-[#1A0F0C]
          border border-[#E3C3A4]/60 dark:border-[#3C2317]
          shadow-[0_4px_20px_rgba(198,142,88,0.04)]
          dark:shadow-[0_4px_20px_rgba(0,0,0,0.12)]
        "
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-right text-sm">
            <thead>
              <tr className="bg-[#F7F0E7] dark:bg-[#231511] text-[#8C7A6B] dark:text-[#B9A18F] border-b border-[#E3C3A4]/50 dark:border-[#3C2317]">
                <th className="px-5 py-4 font-extrabold whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[#C68E58]" />
                    شماره سفارش
                  </div>
                </th>

                <th className="px-5 py-4 font-extrabold whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <UserRound className="w-4 h-4 text-[#C68E58]" />
                    مشتری
                  </div>
                </th>

                <th className="px-5 py-4 font-extrabold whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-[#C68E58]" />
                    زمان ثبت
                  </div>
                </th>

                <th className="px-5 py-4 font-extrabold whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-[#C68E58]" />
                    مبلغ (تومان)
                  </div>
                </th>

                <th className="px-5 py-4 font-extrabold whitespace-nowrap">
                  وضعیت
                </th>

                <th className="px-5 py-4 font-extrabold whitespace-nowrap text-center">
                  عملیات
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E3C3A4]/35 dark:divide-[#3C2317]/80">
              {RECENT_ORDERS_DATA.length > 0 ? (
                RECENT_ORDERS_DATA.map((order, index) => {
                  const currentStatus = getCurrentOrderStatus(
                    order.id,
                    order.status
                  );

                  const statusStyle =
                    getStatusStyle(currentStatus);

                  const IconComponent = statusStyle.icon;

                  const avatar =
                    CUSTOMER_AVATARS[
                      index % CUSTOMER_AVATARS.length
                    ] ?? DEFAULT_AVATAR;

                  return (
                    <tr
                      key={order.id}
                      className="
                        group
                        hover:bg-[#F8F0E6]/70
                        dark:hover:bg-[#2A1B16]/70
                        transition-colors duration-200
                      "
                    >
                      <td className="px-5 py-4">
                        <span
                          className="
                            inline-flex items-center
                            px-3 py-1.5 rounded-lg
                            bg-[#F2E6D8] dark:bg-[#352116]
                            text-[#805536] dark:text-[#E5B98F]
                            font-black text-sm tracking-wide dir-ltr
                          "
                        >
                          {order.id}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={avatar}
                            alt={order.customer}
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = DEFAULT_AVATAR;
                            }}
                            className="
                              w-9 h-9 rounded-xl shrink-0
                              object-cover
                              border border-[#E3C3A4]/70
                              dark:border-[#493024] shadow-sm
                            "
                          />

                          <span className="font-bold text-[#4A3022] dark:text-[#F0E3D8] whitespace-nowrap">
                            {order.customer}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-[#8C7A6B] dark:text-[#B5A091] text-xs font-bold whitespace-nowrap">
                          {order.time}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="font-black text-[#A96F43] dark:text-[#D9A477] whitespace-nowrap">
                          {order.total}
                        </span>
                      </td>

                      {/* Dynamic Status */}
                      <td className="px-5 py-4">
                        <span
                          className={`
                            inline-flex items-center gap-2
                            px-3 py-1.5 rounded-xl
                            text-xs font-extrabold border whitespace-nowrap
                            ${statusStyle.color}
                          `}
                        >
                          <IconComponent className="w-3.5 h-3.5" />

                          {getStatusLabel(currentStatus)}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleViewDetails(order, index)
                          }
                          className="
                            inline-flex items-center justify-center gap-2
                            px-3.5 py-2 rounded-xl
                            bg-white dark:bg-[#2A1B16]
                            border border-[#E3C3A4]/60 dark:border-[#493024]
                            text-[#A96F43] dark:text-[#D9A477]
                            text-xs font-extrabold
                            hover:bg-[#C68E58] hover:border-[#C68E58]
                            hover:text-white
                            dark:hover:bg-[#A96F43] dark:hover:border-[#A96F43]
                            dark:hover:text-white
                            hover:shadow-[0_4px_12px_rgba(198,142,88,0.18)]
                            transition-all duration-300 active:scale-95
                          "
                        >
                          <Eye className="w-4 h-4" />
                          جزئیات
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116]">
                        <ShoppingBag className="w-7 h-7 text-[#C68E58]" />
                      </div>

                      <p className="font-bold text-[#8C7A6B] dark:text-[#B9A18F]">
                        هنوز سفارشی ثبت نشده است.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onStatusChange={handleStatusChange}
      />
    </section>
  );
}
