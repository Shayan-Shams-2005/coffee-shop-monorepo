
"use client";

import { useEffect, useState } from "react";
import {
  RotateCcw,
  X,
  UserRound,
  MessageSquareText,
  Package,
  Image as ImageIcon,
  Clock,
  CheckCircle2,
  Check,
  AlertCircle,
} from "lucide-react";

import { RETURN_STATUS_CONFIG } from "../constants";
import type {
  ReturnRequest,
  ReturnRequestStatus,
} from "../types";

interface ReturnDetailsModalProps {
  request: ReturnRequest | null;
  onClose: () => void;
  onDecision: (
    id: string,
    status: ReturnRequestStatus,
    message: string
  ) => void;
}

export function ReturnDetailsModal({
  request,
  onClose,
  onDecision,
}: ReturnDetailsModalProps) {
  const [adminMessage, setAdminMessage] = useState("");
  const [decision, setDecision] =
    useState<ReturnRequestStatus | null>(null);

  useEffect(() => {
    if (request) {
      setAdminMessage(request.adminMessage ?? "");
      setDecision(null);
    }
  }, [request]);

  useEffect(() => {
    if (!request) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [request, onClose]);

  if (!request) return null;

  const status = RETURN_STATUS_CONFIG[request.status];
  const StatusIcon = status.icon;

  const canSubmit = adminMessage.trim().length > 0;

  const handleDecision = () => {
    if (!decision || !canSubmit) return;

    onDecision(request.id, decision, adminMessage.trim());
  };

  return (
    <div
      className="
        fixed inset-0 z-[150]
        flex items-center justify-center
        p-3 sm:p-5
        bg-black/50
        backdrop-blur-[3px]
        animate-in fade-in duration-200
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="return-details-title"
        className="
          w-full max-w-2xl
          max-h-[92vh]
          flex flex-col
          rounded-[1.5rem]
          overflow-hidden
          bg-[#FCF9F5] dark:bg-[#211510]
          border border-[#E3C3A4]/70 dark:border-[#493024]
          shadow-2xl
          animate-in zoom-in-95 duration-200
        "
      >
        {/* Header */}

        <div className="flex items-center justify-between gap-3 p-5 border-b border-[#E3C3A4]/50 dark:border-[#493024] bg-[#F7F0E7] dark:bg-[#2B1D16] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#EAD8C2] dark:bg-[#493021] text-[#A96F43] dark:text-[#D9A477]">
              <RotateCcw className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <h2
                id="return-details-title"
                className="font-black text-sm sm:text-base text-[#4A3022] dark:text-[#F0E3D8]"
              >
                جزئیات درخواست مرجوعی
              </h2>

              <p className="text-[11px] font-bold text-[#9A8878] dark:text-[#A99585] mt-1">
                {request.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="
              w-9 h-9 shrink-0 rounded-xl
              flex items-center justify-center
              text-[#8C7A6B] dark:text-[#B9A18F]
              hover:bg-[#EBDDCA] dark:hover:bg-[#493021]
              transition-colors
            "
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}

        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Status */}

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#8C7A6B] dark:text-[#B9A18F]">
              وضعیت درخواست
            </span>

            <span
              className={`
                inline-flex items-center gap-1.5
                px-3 py-1.5 rounded-lg border
                text-xs font-extrabold
                ${status.className}
              `}
            >
              <StatusIcon className="w-4 h-4" />
              {status.label}
            </span>
          </div>

          {/* Customer Information */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                <UserRound className="w-3.5 h-3.5" />
                مشتری
              </span>

              <p className="mt-2 text-sm font-black text-[#4A3022] dark:text-[#F0E3D8]">
                {request.customer}
              </p>
            </div>

            <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                <Clock className="w-3.5 h-3.5" />
                زمان ثبت درخواست
              </span>

              <p className="mt-2 text-sm font-black text-[#4A3022] dark:text-[#F0E3D8]">
                {request.time}
              </p>
            </div>
          </div>

          {/* Product Information */}

          <div className="rounded-xl border border-[#E3C3A4]/60 dark:border-[#493024] p-4 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F2E6D8] dark:bg-[#352116] flex items-center justify-center text-[#B77A45] dark:text-[#D9A477]">
                <Package className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                  محصول درخواستی
                </p>

                <p className="mt-1 text-sm font-black text-[#4A3022] dark:text-[#F0E3D8]">
                  {request.product}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-[#E3C3A4]/40 dark:border-[#493024]">
              <div>
                <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                  شماره سفارش
                </p>

                <p className="mt-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9]">
                  {request.orderId}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                  تعداد
                </p>

                <p className="mt-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9]">
                  {request.quantity.toLocaleString("fa-IR")} عدد
                </p>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                  مبلغ محصول
                </p>

                <p className="mt-1.5 text-xs font-extrabold text-[#A96F43] dark:text-[#D9A477]">
                  {request.price}
                </p>
              </div>
            </div>
          </div>

          {/* Return Reason */}

          <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-4">
            <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-2">
              علت مرجوعی
            </p>

            <p className="text-sm font-black text-[#A96F43] dark:text-[#D9A477]">
              {request.reason}
            </p>
          </div>

          {/* User Description */}

          <div className="rounded-xl border border-[#E3C3A4]/60 dark:border-[#493024] bg-white/60 dark:bg-[#2A1B16]/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9] mb-2">
              <MessageSquareText className="w-4 h-4 text-[#C68E58]" />
              توضیحات مشتری
            </p>

            <p className="text-xs leading-7 font-medium text-[#725C4B] dark:text-[#D0BBA9] whitespace-pre-wrap">
              {request.description}
            </p>
          </div>

          {/* Images */}

          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9]">
                <ImageIcon className="w-4 h-4 text-[#C68E58]" />
                تصاویر ارسالی مشتری
              </p>

              <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585]">
                {(request.images ?? []).slice(0, 5).length.toLocaleString("fa-IR")} از ۵ تصویر
              </span>
            </div>

            {(request.images ?? []).length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {(request.images ?? []).slice(0, 5).map((image, index) => (
                  <a
                    key={`${request.id}-image-${index}`}
                    href={image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      aspect-square overflow-hidden rounded-xl
                      border border-[#E3C3A4]/70 dark:border-[#493024]
                      bg-[#F5EBDD] dark:bg-[#302119]
                      group
                    "
                  >
                    <img
                      src={image}
                      alt={`تصویر شماره ${index + 1}`}
                      className="
                        w-full h-full object-cover
                        transition-transform duration-300
                        group-hover:scale-110
                      "
                    />
                  </a>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-7 rounded-xl border border-dashed border-[#E3C3A4] dark:border-[#493024] bg-[#F8F2EA] dark:bg-[#2A1B16]">
                <ImageIcon className="w-7 h-7 text-[#C6AA8F]" />

                <p className="text-xs font-bold text-[#A18B78] dark:text-[#A99585]">
                  تصویری توسط مشتری ارسال نشده است.
                </p>
              </div>
            )}
          </div>

          {/* Admin Message */}

          {request.status === "pending" ? (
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
                value={adminMessage}
                onChange={(event) => setAdminMessage(event.target.value)}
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
                  focus:border-[#C68E58]
                  focus:ring-2 focus:ring-[#C68E58]/10
                  transition-all
                "
              />

              <div className="flex items-center justify-between">
                <p className="text-[10px] text-[#A18B78] dark:text-[#A99585]">
                  ثبت تصمیم بدون پیام امکان‌پذیر نیست.
                </p>

                <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] tabular-nums">
                  {adminMessage.length.toLocaleString("fa-IR")}/۱۰۰۰
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E3C3A4]/60 dark:border-[#493024] bg-[#F5EBDD] dark:bg-[#2A1B16] p-4">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9] mb-2">
                <MessageSquareText className="w-4 h-4 text-[#C68E58]" />
                پیام ثبت‌شده ادمین
              </p>

              {request.adminMessage ? (
                <p className="text-xs leading-7 font-medium text-[#725C4B] dark:text-[#D0BBA9] whitespace-pre-wrap">
                  {request.adminMessage}
                </p>
              ) : (
                <p className="text-xs font-medium text-[#A18B78] dark:text-[#A99585]">
                  پیامی برای این درخواست ثبت نشده است.
                </p>
              )}
            </div>
          )}

          {/* Confirmation Notice */}

          {decision && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-500/10 p-3">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />

              <p className="text-xs leading-6 font-bold text-amber-800 dark:text-amber-300">
                {decision === "approved"
                  ? "در حال تأیید درخواست هستید. با ثبت نهایی، وضعیت درخواست به تأیید شده تغییر می‌کند."
                  : "در حال رد درخواست هستید. با ثبت نهایی، وضعیت درخواست به رد شده تغییر می‌کند."}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}

        <div className="p-5 pt-3 border-t border-[#E3C3A4]/40 dark:border-[#493024] flex flex-wrap items-center gap-2 shrink-0">
          {request.status === "pending" ? (
            decision ? (
              <>
                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={handleDecision}
                  className={`
                    flex-1 min-w-[150px]
                    inline-flex items-center justify-center gap-2
                    px-4 py-3 rounded-xl
                    text-white text-xs font-extrabold
                    transition-all
                    disabled:opacity-40 disabled:cursor-not-allowed
                    ${
                      decision === "approved"
                        ? "bg-emerald-600 hover:bg-emerald-700"
                        : "bg-rose-600 hover:bg-rose-700"
                    }
                  `}
                >
                  <Check className="w-4 h-4" />
                  {decision === "approved"
                    ? "تأیید نهایی درخواست"
                    : "رد نهایی درخواست"}
                </button>

                <button
                  type="button"
                  onClick={() => setDecision(null)}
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
                  disabled={!canSubmit}
                  onClick={() => setDecision("approved")}
                  className="
                    flex-1 min-w-[120px]
                    inline-flex items-center justify-center gap-2
                    px-4 py-3 rounded-xl
                    bg-emerald-600 text-white
                    text-xs font-extrabold
                    hover:bg-emerald-700
                    transition-colors
                    disabled:opacity-40 disabled:cursor-not-allowed
                  "
                >
                  <CheckCircle2 className="w-4 h-4" />
                  تأیید درخواست
                </button>

                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={() => setDecision("rejected")}
                  className="
                    flex-1 min-w-[120px]
                    inline-flex items-center justify-center gap-2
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
              onClick={onClose}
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
  );
}
