
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  RotateCcw,
  ChevronLeft,
  Eye,
  Check,
  X,
  Package,
  UserRound,
  CalendarDays,
  MessageSquareText,
  Clock,
  CheckCircle2,
  XCircle,
  Coffee,
  Image as ImageIcon,
  Send,
} from "lucide-react";

// ==========================================
// Types
// ==========================================

type ReturnRequestStatus = "pending" | "approved" | "rejected";

interface ReturnRequest {
  id: string;
  orderId: string;
  customer: string;
  product: string;
  quantity: number;
  price: string;
  time: string;
  reason: string;
  description: string;
  images?: string[];
  status: ReturnRequestStatus;
  adminMessage?: string;
}

// ==========================================
// Mock Data
// ==========================================

const INITIAL_RETURN_REQUESTS: ReturnRequest[] = [
  {
    id: "RET-1024",
    orderId: "NEO-8475",
    customer: "نگار محمدی",
    product: "قهوه عربیکا اتیوپی",
    quantity: 1,
    price: "۸۵۰,۰۰۰ تومان",
    time: "۱۵ دقیقه پیش",
    reason: "عدم تطابق محصول با توضیحات",
    description:
      "محصول دریافت‌شده با توضیحات درج‌شده در سایت مطابقت ندارد. لطفاً درخواست مرجوعی را بررسی کنید.",
    images: [
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600",
    ],
    status: "pending",
  },
  {
    id: "RET-1023",
    orderId: "NEO-8473",
    customer: "امیر حسینی",
    product: "موکاپات سه کاپ",
    quantity: 1,
    price: "۱,۲۰۰,۰۰۰ تومان",
    time: "۲ ساعت پیش",
    reason: "آسیب‌دیدگی محصول",
    description:
      "بسته‌بندی محصول هنگام تحویل آسیب دیده بود و بدنه موکاپات نیز دچار فرورفتگی شده است.",
    images: [
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600",
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600",
    ],
    status: "pending",
  },
  {
    id: "RET-1022",
    orderId: "NEO-8471",
    customer: "سارا احمدی",
    product: "فرنچ پرس ۶۰۰ میلی‌لیتری",
    quantity: 2,
    price: "۹۶۰,۰۰۰ تومان",
    time: "دیروز",
    reason: "انصراف از خرید",
    description:
      "پس از دریافت سفارش، تصمیم گرفتم محصول را مرجوع کنم. کالا استفاده نشده و در بسته‌بندی اصلی قرار دارد.",
    images: [
      "https://images.unsplash.com/photo-1517256673644-36ad11246d21?w=600",
    ],
    status: "pending",
  },
];

// ==========================================
// Status Config
// ==========================================

const STATUS_CONFIG: Record<
  ReturnRequestStatus,
  {
    label: string;
    icon: typeof Clock;
    className: string;
  }
> = {
  pending: {
    label: "در انتظار بررسی",
    icon: Clock,
    className:
      "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/20",
  },
  approved: {
    label: "تأیید شده",
    icon: CheckCircle2,
    className:
      "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20",
  },
  rejected: {
    label: "رد شده",
    icon: XCircle,
    className:
      "text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-500/10 dark:border-rose-500/20",
  },
};

// ==========================================
// Component
// ==========================================

export function DashboardReturnRequests() {
  const [requests, setRequests] = useState(INITIAL_RETURN_REQUESTS);

  const [selectedRequest, setSelectedRequest] =
    useState<ReturnRequest | null>(null);

  const [adminMessageDraft, setAdminMessageDraft] = useState("");

  const [decisionToConfirm, setDecisionToConfirm] =
    useState<ReturnRequestStatus | null>(null);

  // ==========================================
  // Open Details Modal
  // ==========================================

  const openRequestDetails = (
    request: ReturnRequest,
    decision: ReturnRequestStatus | null = null
  ) => {
    setSelectedRequest(request);
    setAdminMessageDraft(request.adminMessage ?? "");
    setDecisionToConfirm(decision);
  };

  // ==========================================
  // Update Request Status
  // ==========================================

  const updateRequestStatus = (
    id: string,
    status: ReturnRequestStatus
  ) => {
    const message = adminMessageDraft.trim();

    if (!message) return;

    const updatedRequest: ReturnRequest = {
      ...requests.find((request) => request.id === id)!,
      status,
      adminMessage: message,
    };

    setRequests((previous) =>
      previous.map((request) =>
        request.id === id ? updatedRequest : request
      )
    );

    setSelectedRequest(updatedRequest);
    setDecisionToConfirm(null);
  };

  const pendingCount = requests.filter(
    (request) => request.status === "pending"
  ).length;

  const canSubmitMessage = adminMessageDraft.trim().length > 0;

  return (
    <section dir="rtl" className="space-y-5">
      {/* Section Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 rounded-full bg-[#C68E58]" />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-black text-[#4A3022] dark:text-[#EAE0D5]">
                درخواست‌های مرجوعی
              </h2>

              {pendingCount > 0 && (
                <span
                  className="
                    inline-flex items-center justify-center
                    min-w-6 h-6 px-2
                    rounded-full
                    text-[11px] font-black
                    text-amber-700 bg-amber-100
                    dark:text-amber-300 dark:bg-amber-500/15
                  "
                >
                  {pendingCount}
                </span>
              )}
            </div>

            <p className="text-xs font-medium text-[#9A8878] dark:text-[#A99585] mt-1">
              بررسی و مدیریت درخواست‌های بازگشت کالا
            </p>
          </div>
        </div>

        <Link
          href="/admin/returns"
          className="
            inline-flex items-center gap-1.5
            px-3.5 py-2
            rounded-xl
            text-sm font-bold
            text-[#A96F43] dark:text-[#D9A477]
            bg-[#F5EBDD] dark:bg-[#352116]
            hover:bg-[#EEDCC6] dark:hover:bg-[#442B1B]
            transition-all duration-300
            group
          "
        >
          مشاهده همه
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
        </Link>
      </div>

      {/* Requests Container */}

      <div
        className="
          overflow-hidden
          rounded-[1.5rem]
          bg-[#FCF9F5] dark:bg-[#1A0F0C]
          border border-[#E3C3A4]/60 dark:border-[#3C2317]
          shadow-[0_4px_20px_rgba(198,142,88,0.04)]
          dark:shadow-[0_4px_20px_rgba(0,0,0,0.12)]
        "
      >
        {requests.length > 0 ? (
          <div className="divide-y divide-[#E3C3A4]/35 dark:divide-[#3C2317]/80">
            {requests.map((request) => {
              const status = STATUS_CONFIG[request.status];
              const StatusIcon = status.icon;

              return (
                <div
                  key={request.id}
                  className="
                    p-4 sm:p-5
                    hover:bg-[#F8F0E6]/60
                    dark:hover:bg-[#2A1B16]/50
                    transition-colors duration-200
                  "
                >
                  <div className="flex flex-col xl:flex-row xl:items-center gap-4">
                    {/* Request Information */}

                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div
                        className="
                          w-12 h-12 shrink-0
                          rounded-2xl
                          flex items-center justify-center
                          bg-[#F2E6D8] dark:bg-[#352116]
                          text-[#B77A45] dark:text-[#D9A477]
                        "
                      >
                        <Coffee className="w-6 h-6" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-black text-sm text-[#4A3022] dark:text-[#F0E3D8]">
                            {request.product}
                          </h3>

                          <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585]">
                            × {request.quantity}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C7A6B] dark:text-[#B5A091]">
                            <UserRound className="w-3.5 h-3.5" />
                            {request.customer}
                          </span>

                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C7A6B] dark:text-[#B5A091]">
                            <CalendarDays className="w-3.5 h-3.5" />
                            {request.time}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Reason & Status */}

                    <div className="flex flex-wrap items-center gap-3 xl:w-[290px] xl:shrink-0">
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#9F8B7B] mb-1">
                          علت مرجوعی
                        </p>

                        <p className="text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9] truncate">
                          {request.reason}
                        </p>
                      </div>

                      <span
                        className={`
                          inline-flex items-center gap-1.5
                          px-2.5 py-1.5
                          rounded-lg border
                          text-[10px] font-extrabold
                          whitespace-nowrap
                          ${status.className}
                        `}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        {status.label}
                      </span>
                    </div>

                    {/* Actions */}

                    <div className="flex flex-wrap items-center gap-2 xl:justify-end">
                      <button
                        type="button"
                        onClick={() => openRequestDetails(request)}
                        className="
                          inline-flex items-center justify-center gap-1.5
                          px-3 py-2
                          rounded-xl
                          bg-white dark:bg-[#2A1B16]
                          border border-[#E3C3A4]/60 dark:border-[#493024]
                          text-[#A96F43] dark:text-[#D9A477]
                          text-xs font-extrabold
                          hover:bg-[#C68E58] hover:border-[#C68E58]
                          hover:text-white
                          dark:hover:bg-[#A96F43] dark:hover:border-[#A96F43]
                          transition-all duration-200
                          active:scale-95
                        "
                      >
                        <Eye className="w-4 h-4" />
                        جزئیات
                      </button>

                      {request.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              openRequestDetails(request, "approved")
                            }
                            className="
                              inline-flex items-center justify-center gap-1.5
                              px-3 py-2
                              rounded-xl
                              bg-emerald-600
                              text-white
                              text-xs font-extrabold
                              hover:bg-emerald-700
                              shadow-sm shadow-emerald-600/10
                              transition-all duration-200
                              active:scale-95
                            "
                          >
                            <Check className="w-4 h-4" />
                            تأیید
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              openRequestDetails(request, "rejected")
                            }
                            className="
                              inline-flex items-center justify-center gap-1.5
                              px-3 py-2
                              rounded-xl
                              bg-rose-50 dark:bg-rose-500/10
                              border border-rose-200 dark:border-rose-500/20
                              text-rose-600 dark:text-rose-400
                              text-xs font-extrabold
                              hover:bg-rose-600 hover:border-rose-600
                              hover:text-white
                              transition-all duration-200
                              active:scale-95
                            "
                          >
                            <X className="w-4 h-4" />
                            رد
                          </button>
                        </>
                      ) : (
                        <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#9F8B7B] px-2">
                          بررسی شده
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116]">
                <RotateCcw className="w-7 h-7 text-[#C68E58]" />
              </div>

              <p className="font-bold text-[#8C7A6B] dark:text-[#B9A18F]">
                درخواستی برای مرجوعی ثبت نشده است.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* ========================================== */}
      {/* Request Details Modal */}
      {/* ========================================== */}

      {selectedRequest && (
        <div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            p-4
            bg-black/50
            backdrop-blur-[3px]
          "
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRequest(null);
              setDecisionToConfirm(null);
            }
          }}
        >
          <div
            dir="rtl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="return-request-title"
            className="
              w-full max-w-lg
              max-h-[90vh]
              flex flex-col
              rounded-[1.5rem]
              overflow-hidden
              bg-[#FCF9F5] dark:bg-[#211510]
              border border-[#E3C3A4]/70 dark:border-[#493024]
              shadow-2xl
              animate-in fade-in zoom-in-95 duration-200
            "
          >
            {/* Modal Header */}

            <div className="flex items-center justify-between p-5 border-b border-[#E3C3A4]/50 dark:border-[#493024] bg-[#F7F0E7] dark:bg-[#2B1D16] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#EAD8C2] dark:bg-[#493021] text-[#A96F43] dark:text-[#D9A477]">
                  <RotateCcw className="w-5 h-5" />
                </div>

                <div>
                  <h3
                    id="return-request-title"
                    className="font-black text-[#4A3022] dark:text-[#F0E3D8]"
                  >
                    جزئیات درخواست مرجوعی
                  </h3>

                  <p className="text-[11px] font-bold text-[#9A8878] dark:text-[#A99585] mt-1">
                    {selectedRequest.id}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedRequest(null);
                  setDecisionToConfirm(null);
                }}
                aria-label="بستن"
                className="
                  w-9 h-9 rounded-xl
                  flex items-center justify-center
                  text-[#8C7A6B] dark:text-[#B9A18F]
                  hover:bg-[#EBDDCA] dark:hover:bg-[#493021]
                  transition-colors
                "
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}

            <div className="p-5 space-y-5 overflow-y-auto">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-[#8C7A6B] dark:text-[#B9A18F]">
                  وضعیت درخواست
                </span>

                {(() => {
                  const config = STATUS_CONFIG[selectedRequest.status];
                  const Icon = config.icon;

                  return (
                    <span
                      className={`
                        inline-flex items-center gap-1.5
                        px-3 py-1.5 rounded-lg border
                        text-xs font-extrabold
                        ${config.className}
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      {config.label}
                    </span>
                  );
                })()}
              </div>

              {/* Customer & Reason */}

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                    <UserRound className="w-3.5 h-3.5" />
                    مشتری
                  </span>

                  <p className="mt-2 text-sm font-black text-[#4A3022] dark:text-[#F0E3D8]">
                    {selectedRequest.customer}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                    <MessageSquareText className="w-3.5 h-3.5" />
                    علت مرجوعی
                  </span>

                  <p className="mt-2 text-sm font-black text-[#A96F43] dark:text-[#D9A477]">
                    {selectedRequest.reason}
                  </p>
                </div>
              </div>

              {/* Product Information */}

              <div className="space-y-3">
                <div>
                  <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-1.5">
                    محصول درخواستی
                  </p>

                  <div className="flex items-center gap-2 text-sm font-extrabold text-[#4A3022] dark:text-[#F0E3D8]">
                    <Package className="w-4 h-4 text-[#C68E58]" />
                    {selectedRequest.product}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-1.5">
                      تعداد
                    </p>

                    <p className="text-sm font-extrabold text-[#4A3022] dark:text-[#F0E3D8]">
                      {selectedRequest.quantity} عدد
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-1.5">
                      مبلغ محصول
                    </p>

                    <p className="text-sm font-extrabold text-[#A96F43] dark:text-[#D9A477]">
                      {selectedRequest.price}
                    </p>
                  </div>
                </div>
              </div>

              {/* Uploaded Images */}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                    <ImageIcon className="w-4 h-4 text-[#C68E58]" />
                    تصاویر ارسالی کاربر
                  </p>

                  <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585]">
                    {Math.min(selectedRequest.images?.length ?? 0, 5)} از ۵ تصویر
                  </span>
                </div>

                {(selectedRequest.images ?? []).length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {(selectedRequest.images ?? [])
                      .slice(0, 5)
                      .map((image, index) => (
                        <a
                          key={`${selectedRequest.id}-image-${index}`}
                          href={image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                            relative aspect-square
                            overflow-hidden rounded-xl
                            border border-[#E3C3A4]/70 dark:border-[#493024]
                            bg-[#F5EBDD] dark:bg-[#302119]
                            group
                          "
                        >
                          <img
                            src={image}
                            alt={`تصویر شماره ${index + 1} درخواست مرجوعی`}
                            className="
                              w-full h-full object-cover
                              transition-transform duration-300
                              group-hover:scale-110
                            "
                          />

                          <div
                            className="
                              absolute inset-0
                              bg-black/0 group-hover:bg-black/20
                              transition-colors
                            "
                          />
                        </a>
                      ))}
                  </div>
                ) : (
                  <div
                    className="
                      flex flex-col items-center justify-center gap-2
                      py-7 rounded-xl
                      border border-dashed border-[#E3C3A4] dark:border-[#493024]
                      bg-[#F8F2EA] dark:bg-[#2A1B16]
                    "
                  >
                    <ImageIcon className="w-7 h-7 text-[#C6AA8F]" />

                    <p className="text-xs font-bold text-[#A18B78] dark:text-[#A99585]">
                      تصویری توسط کاربر ارسال نشده است.
                    </p>
                  </div>
                )}
              </div>

              {/* User Description */}

              <div className="rounded-xl border border-[#E3C3A4]/60 dark:border-[#493024] bg-white/60 dark:bg-[#2A1B16]/60 p-3">
                <p className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-2">
                  <MessageSquareText className="w-3.5 h-3.5" />
                  توضیحات کاربر
                </p>

                <p className="text-xs leading-7 font-medium text-[#725C4B] dark:text-[#D0BBA9]">
                  {selectedRequest.description}
                </p>
              </div>

              {/* Admin Message */}

              {selectedRequest.status === "pending" ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9]">
                      <MessageSquareText className="w-4 h-4 text-[#C68E58]" />
                      پیام ادمین به مشتری
                    </p>

                    <span className="text-[10px] font-bold text-rose-500">
                      الزامی
                    </span>
                  </div>

                  <textarea
                    value={adminMessageDraft}
                    onChange={(event) =>
                      setAdminMessageDraft(event.target.value)
                    }
                    rows={4}
                    maxLength={1000}
                    placeholder="دلیل تأیید یا رد درخواست را برای مشتری بنویسید..."
                    className="
                      w-full resize-none
                      rounded-xl p-3
                      text-xs leading-7 font-medium
                      text-[#4A3022] dark:text-[#F0E3D8]
                      placeholder:text-[#B5A091] dark:placeholder:text-[#806B5C]
                      bg-white dark:bg-[#2A1B16]
                      border border-[#E3C3A4]/70 dark:border-[#493024]
                      outline-none
                      focus:border-[#C68E58] dark:focus:border-[#A96F43]
                      focus:ring-2 focus:ring-[#C68E58]/10
                      transition-all
                    "
                  />

                  <div className="flex items-center justify-between">
                    <p className="text-[10px] text-[#A18B78] dark:text-[#A99585]">
                      این پیام همراه نتیجه بررسی برای مشتری ارسال خواهد شد.
                    </p>

                    <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] tabular-nums">
                      {adminMessageDraft.length}/۱۰۰۰
                    </span>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#E3C3A4]/60 dark:border-[#493024] bg-[#F5EBDD] dark:bg-[#2A1B16] p-3">
                  <p className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#9A8878] dark:text-[#A99585] mb-2">
                    <MessageSquareText className="w-3.5 h-3.5 text-[#C68E58]" />
                    پیام ادمین به مشتری
                  </p>

                  {selectedRequest.adminMessage ? (
                    <p className="text-xs leading-7 font-medium text-[#725C4B] dark:text-[#D0BBA9] whitespace-pre-wrap">
                      {selectedRequest.adminMessage}
                    </p>
                  ) : (
                    <p className="text-xs font-medium text-[#A18B78] dark:text-[#A99585]">
                      پیامی برای این درخواست ثبت نشده است.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}

            <div className="p-5 pt-0 flex flex-wrap items-center gap-2 shrink-0">
              {selectedRequest.status === "pending" ? (
                decisionToConfirm ? (
                  <>
                    <button
                      type="button"
                      disabled={!canSubmitMessage}
                      onClick={() =>
                        updateRequestStatus(
                          selectedRequest.id,
                          decisionToConfirm
                        )
                      }
                      className={`
                        flex-1 inline-flex items-center justify-center gap-2
                        px-4 py-3 rounded-xl
                        text-white text-xs font-extrabold
                        transition-all
                        disabled:opacity-40 disabled:cursor-not-allowed
                        ${
                          decisionToConfirm === "approved"
                            ? "bg-emerald-600 hover:bg-emerald-700"
                            : "bg-rose-600 hover:bg-rose-700"
                        }
                      `}
                    >
                      {decisionToConfirm === "approved" ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <X className="w-4 h-4" />
                      )}

                      {decisionToConfirm === "approved"
                        ? "تأیید نهایی درخواست"
                        : "رد نهایی درخواست"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDecisionToConfirm(null)}
                      className="
                        px-4 py-3 rounded-xl
                        bg-[#F2E6D8] dark:bg-[#352116]
                        text-[#805536] dark:text-[#E5B98F]
                        text-xs font-extrabold
                        hover:bg-[#EBDDCA] dark:hover:bg-[#493021]
                        transition-colors
                      "
                    >
                      بازگشت
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={!canSubmitMessage}
                      onClick={() => setDecisionToConfirm("approved")}
                      className="
                        flex-1 inline-flex items-center justify-center gap-2
                        px-4 py-3 rounded-xl
                        bg-emerald-600 text-white
                        text-xs font-extrabold
                        hover:bg-emerald-700
                        transition-colors
                        disabled:opacity-40 disabled:cursor-not-allowed
                      "
                    >
                      <Check className="w-4 h-4" />
                      تأیید درخواست
                    </button>

                    <button
                      type="button"
                      disabled={!canSubmitMessage}
                      onClick={() => setDecisionToConfirm("rejected")}
                      className="
                        flex-1 inline-flex items-center justify-center gap-2
                        px-4 py-3 rounded-xl
                        bg-rose-50 dark:bg-rose-500/10
                        border border-rose-200 dark:border-rose-500/20
                        text-rose-600 dark:text-rose-400
                        text-xs font-extrabold
                        hover:bg-rose-600 hover:text-white
                        hover:border-rose-600
                        transition-colors
                        disabled:opacity-40 disabled:cursor-not-allowed
                      "
                    >
                      <X className="w-4 h-4" />
                      رد درخواست
                    </button>
                  </>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRequest(null);
                    setDecisionToConfirm(null);
                  }}
                  className="
                    w-full px-4 py-3 rounded-xl
                    bg-[#F2E6D8] dark:bg-[#352116]
                    text-[#805536] dark:text-[#E5B98F]
                    text-xs font-extrabold
                    hover:bg-[#EBDDCA] dark:hover:bg-[#493021]
                    transition-colors
                  "
                >
                  بستن
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
