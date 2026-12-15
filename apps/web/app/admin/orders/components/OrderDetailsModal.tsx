
"use client";

import { useEffect, useState } from "react";
import {
  Receipt,
  CalendarDays,
  X,
  Ban,
  UserRound,
  Phone,
  MapPin,
  Package,
  CheckCircle2,
  Clock3,
  Truck,
  CircleCheck,
} from "lucide-react";

import {
  STATUS_CONFIG,
  toFarsiNumber,
  formatPrice,
  formatDate,
} from "../types";

import type { Order, OrderStatus } from "../types";

type OrderItemWithImage = Order["items"][number] & {
  image?: string;
};

type OrderWithMockDetails = Omit<Order, "items"> & {
  customerAvatar?: string;
  items: OrderItemWithImage[];
};

interface OrderDetailsModalProps {
  order: Order | null;
  onClose: () => void;
  onStatusChange?: (
    orderId: string,
    newStatus: OrderStatus
  ) => void;
}

const FALLBACK_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop";

const FALLBACK_CUSTOMER_AVATAR =
  "https://randomuser.me/api/portraits/men/32.jpg";

export function OrderDetailsModal({
  order,
  onClose,
  onStatusChange,
}: OrderDetailsModalProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus | null>(
    order?.status ?? null
  );

  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    setCurrentStatus(order?.status ?? null);
    setFeedback("");
  }, [order]);

  if (!order || !currentStatus) return null;

  const mockOrder = order as OrderWithMockDetails;

  const statusConfig = STATUS_CONFIG[currentStatus];

  const statusActions = {
    pending: {
      label: "پرداخت شد",
      nextStatus: "processing" as OrderStatus,
      message: "وضعیت سفارش به درحال پردازش تغییر کرد.",
      icon: CheckCircle2,
      color:
        "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20",
    },

    processing: {
      label: "ارسال شد",
      nextStatus: "shipped" as OrderStatus,
      message: "وضعیت سفارش به ارسال شده تغییر کرد.",
      icon: Truck,
      color:
        "bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20",
    },

    shipped: {
      label: "تحویل داده شد",
      nextStatus: "delivered" as OrderStatus,
      message: "سفارش با موفقیت تحویل داده شد.",
      icon: CircleCheck,
      color:
        "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20",
    },
  };

  const activeAction =
    currentStatus in statusActions
      ? statusActions[
          currentStatus as keyof typeof statusActions
        ]
      : null;

  const itemsTotal = mockOrder.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalQuantity = mockOrder.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // تغییر وضعیت هم در مودال و هم در داشبورد والد
  const handleUpdateStatus = (
    newStatus: OrderStatus,
    message: string
  ) => {
    setCurrentStatus(newStatus);
    setFeedback(message);

    onStatusChange?.(order.id, newStatus);
  };

  const handleCancelOrder = () => {
    if (!confirm("آیا از لغو این سفارش اطمینان دارید؟")) return;

    handleUpdateStatus(
      "cancelled",
      "سفارش با موفقیت لغو شد."
    );
  };

  const displayStatusLabel =
    currentStatus === "processing"
      ? "درحال پردازش"
      : statusConfig.label;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
        className="relative flex flex-col w-full max-w-2xl max-h-[92vh] overflow-hidden rounded-[26px] bg-[#FCF9F5] dark:bg-[#1D1511] border border-[#E8D6C3] dark:border-[#493024] shadow-2xl animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="shrink-0 px-5 sm:px-6 py-5 bg-gradient-to-l from-[#F3E6D6] via-[#F8F0E7] to-[#FCF9F5] dark:from-[#352319] dark:via-[#291B14] dark:to-[#211711] border-b border-[#E8D6C3] dark:border-[#493024]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center bg-[#E8D2BA] dark:bg-[#513725] text-[#A66F43] dark:text-[#E1B184]">
                <Receipt className="w-6 h-6" />
              </div>

              <div className="min-w-0">
                <h2
                  id="order-details-title"
                  className="text-base sm:text-lg font-black text-[#493021] dark:text-[#F1E5D9]"
                >
                  جزئیات سفارش
                </h2>

                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <span className="text-xs font-black text-[#A66F43] dark:text-[#D9A477] dir-ltr">
                    {order.id}
                  </span>

                  <span className="w-1 h-1 rounded-full bg-[#C7AA8C]" />

                  <span className="text-[11px] font-bold text-[#927D6B] dark:text-[#B9A18F] flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5" />
                    {toFarsiNumber(formatDate(order.date))}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-[#8F7967] dark:text-[#C1A995] bg-white/70 dark:bg-white/5 hover:bg-[#E9D8C6] dark:hover:bg-white/10 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6">
          {/* Status */}
          <section className="rounded-2xl border border-[#E7D5C2] dark:border-[#493024] bg-white dark:bg-[#261B15] overflow-hidden">
            <div className="px-4 py-3 border-b border-[#EDE0D2] dark:border-[#493024] flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F5EBDD] dark:bg-[#3A291F] text-[#A66F43] dark:text-[#D9A477]">
                <Clock3 className="w-4 h-4" />
              </div>

              <span className="text-xs font-black text-[#563C2B] dark:text-[#E9D9CB]">
                وضعیت سفارش
              </span>
            </div>

            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-[#927D6B] dark:text-[#B9A18F]">
                  وضعیت فعلی
                </span>

                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold border ${statusConfig.bg.replace(
                    "bg-",
                    "border-"
                  )} ${statusConfig.bg} ${statusConfig.color}`}
                >
                  {statusConfig.icon}
                  {displayStatusLabel}
                </div>
              </div>

              {feedback && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />

                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {feedback}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {activeAction && (
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateStatus(
                        activeAction.nextStatus,
                        activeAction.message
                      )
                    }
                    className={`flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-extrabold transition-all ${activeAction.color}`}
                  >
                    <activeAction.icon className="w-4 h-4" />
                    {activeAction.label}
                  </button>
                )}

                {currentStatus !== "cancelled" &&
                  currentStatus !== "delivered" && (
                    <button
                      type="button"
                      onClick={handleCancelOrder}
                      className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-extrabold hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-all"
                    >
                      <Ban className="w-4 h-4" />
                      لغو سفارش
                    </button>
                  )}
              </div>
            </div>
          </section>

          {/* Customer */}
          <section className="space-y-3">
            <h3 className="text-sm font-black text-[#493021] dark:text-[#F1E5D9]">
              اطلاعات مشتری
            </h3>

            <div className="rounded-2xl bg-white dark:bg-[#261B15] border border-[#E7D5C2] dark:border-[#493024] p-4">
              <div className="flex items-center gap-3 pb-4 border-b border-[#EEE2D5] dark:border-[#493024]">
                <img
                  src={
                    mockOrder.customerAvatar ||
                    FALLBACK_CUSTOMER_AVATAR
                  }
                  alt={order.customerName}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src =
                      FALLBACK_CUSTOMER_AVATAR;
                  }}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-[#E7D5C2] dark:border-[#65462F] shadow-sm"
                />

                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                    نام و نام خانوادگی
                  </p>

                  <p className="text-sm font-black text-[#493021] dark:text-[#F1E5D9]">
                    {order.customerName}
                  </p>

                  <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-bold text-[#A66F43] dark:text-[#D9A477]">
                    <UserRound className="w-3 h-3" />
                    مشتری فروشگاه
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#F5EBDD] dark:bg-[#3A291F] text-[#A66F43] dark:text-[#D9A477]">
                    <Phone className="w-4 h-4" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585]">
                      شماره تماس
                    </p>

                    <p className="text-xs font-extrabold text-[#493021] dark:text-[#F1E5D9] dir-ltr text-right mt-1">
                      {toFarsiNumber(order.phone)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <div className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-[#F5EBDD] dark:bg-[#3A291F] text-[#A66F43] dark:text-[#D9A477]">
                    <MapPin className="w-4 h-4" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585]">
                      آدرس ارسال
                    </p>

                    <p className="text-xs font-bold leading-6 text-[#493021] dark:text-[#F1E5D9] mt-1">
                      {order.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Products */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black text-[#493021] dark:text-[#F1E5D9]">
                  محصولات سفارش
                </h3>

                <span className="px-2 py-0.5 rounded-lg bg-[#F0E3D4] dark:bg-[#493021] text-[#96633D] dark:text-[#D9A477] text-[10px] font-black">
                  {toFarsiNumber(mockOrder.items.length)} محصول
                </span>
              </div>

              <Package className="w-4 h-4 text-[#A18B78] dark:text-[#A99585]" />
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#E7D5C2] dark:border-[#493024] bg-white dark:bg-[#261B15]">
              <div className="divide-y divide-[#EEE2D5] dark:divide-[#493024]">
                {mockOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 sm:p-4 hover:bg-[#FCF8F3] dark:hover:bg-[#302119] transition-colors"
                  >
                    <div className="w-[66px] h-[66px] shrink-0 rounded-xl overflow-hidden bg-[#F5EBDD] dark:bg-[#3A291F] border border-[#E7D5C2] dark:border-[#493024]">
                      <img
                        src={item.image || FALLBACK_PRODUCT_IMAGE}
                        alt={item.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src =
                            FALLBACK_PRODUCT_IMAGE;
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-[#493021] dark:text-[#F1E5D9] leading-6">
                        {item.name}
                      </p>

                      <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mt-1">
                        قیمت واحد: {formatPrice(item.price)}
                      </p>

                      <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mt-1">
                        تعداد: {toFarsiNumber(item.quantity)}
                      </p>
                    </div>

                    <div className="text-left shrink-0">
                      <p className="text-xs sm:text-sm font-black text-[#A66F43] dark:text-[#D9A477]">
                        {formatPrice(item.price * item.quantity)}
                      </p>

                      <p className="text-[9px] text-[#A18B78] dark:text-[#A99585] mt-1">
                        مجموع کالا
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="p-4 bg-gradient-to-l from-[#F1E4D4] to-[#FAF5EF] dark:from-[#3A281D] dark:to-[#2B1D16] border-t border-[#E7D5C2] dark:border-[#493024] space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#927D6B] dark:text-[#B9A18F]">
                  <span>تعداد کل اقلام</span>

                  <span>{toFarsiNumber(totalQuantity)}</span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#DCC5AD] dark:border-[#59402F]">
                  <span className="text-sm font-black text-[#72543D] dark:text-[#D7B99B]">
                    جمع کل سفارش
                  </span>

                  <span className="text-lg sm:text-xl font-black text-[#A66F43] dark:text-[#E1B184] shrink-0">
                    {formatPrice(itemsTotal)}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="shrink-0 px-4 sm:px-6 py-4 border-t border-[#E8D6C3] dark:border-[#493024] bg-[#F8F1E9] dark:bg-[#211711]">
          <button
            type="button"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#76543B] hover:bg-[#62432E] dark:bg-[#A47750] dark:hover:bg-[#B88960] text-white text-xs font-black transition-colors"
          >
            <X className="w-4 h-4" />
            بستن جزئیات
          </button>
        </div>
      </div>
    </div>
  );
}
