
"use client";

import {
  RotateCcw,
  X,
  UserRound,
  MessageSquareText,
  Package,
  Image as ImageIcon,
} from "lucide-react";

import type { ReturnRequest, ReturnRequestStatus } from "./returnRequests.types";
import { STATUS_CONFIG } from "./returnRequests.constants";

interface ReturnRequestDetailsModalProps {
  request: ReturnRequest | null;
  adminMessageDraft: string;
  canSubmitMessage: boolean;
  onMessageChange: (message: string) => void;
  onClose: () => void;
  onDecision: (decision: ReturnRequestStatus) => void;
}

export function ReturnRequestDetailsModal({
  request,
  adminMessageDraft,
  canSubmitMessage,
  onMessageChange,
  onClose,
  onDecision,
}: ReturnRequestDetailsModalProps) {
  if (!request) return null;

  const config = STATUS_CONFIG[request.status];
  const StatusIcon = config.icon;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="return-request-title"
        className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-[1.5rem] overflow-hidden bg-[#FCF9F5] dark:bg-[#211510] border border-[#E3C3A4]/70 dark:border-[#493024] shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#E3C3A4]/50 dark:border-[#493024] bg-[#F7F0E7] dark:bg-[#2B1D16] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#EAD8C2] dark:bg-[#493021] text-[#A96F43] dark:text-[#D9A477]">
              <RotateCcw className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <h3
                id="return-request-title"
                className="font-black text-[#4A3022] dark:text-[#F0E3D8]"
              >
                جزئیات درخواست مرجوعی
              </h3>

              <p className="text-[11px] font-bold text-[#9A8878] dark:text-[#A99585] mt-1">
                {request.id}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-[#8C7A6B] dark:text-[#B9A18F] hover:bg-[#EBDDCA] dark:hover:bg-[#493021] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto min-h-0">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold text-[#8C7A6B] dark:text-[#B9A18F]">
              وضعیت درخواست
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-extrabold ${config.className}`}
            >
              <StatusIcon className="w-4 h-4" />
              {config.label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3 min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                <UserRound className="w-3.5 h-3.5" />
                مشتری
              </span>

              <p className="mt-2 text-sm font-black text-[#4A3022] dark:text-[#F0E3D8]">
                {request.customer}
              </p>
            </div>

            <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3 min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#9A8878] dark:text-[#A99585]">
                <MessageSquareText className="w-3.5 h-3.5" />
                علت مرجوعی
              </span>

              <p className="mt-2 text-sm font-black text-[#A96F43] dark:text-[#D9A477] break-words">
                {request.reason}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-1.5">
                محصول درخواستی
              </p>

              <div className="flex items-center gap-2 text-sm font-extrabold text-[#4A3022] dark:text-[#F0E3D8]">
                <Package className="w-4 h-4 text-[#C68E58] shrink-0" />
                {request.product}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-1.5">
                  تعداد
                </p>

                <p className="text-sm font-extrabold text-[#4A3022] dark:text-[#F0E3D8]">
                  {request.quantity.toLocaleString("fa-IR")} عدد
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold text-[#9A8878] dark:text-[#A99585] mb-1.5">
                  مبلغ محصول
                </p>

                <p className="text-sm font-extrabold text-[#A96F43] dark:text-[#D9A477]">
                  {request.price}
                </p>
              </div>
            </div>
          </div>

          {/* Uploaded Images */}

          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                <ImageIcon className="w-4 h-4 text-[#C68E58]" />
                تصاویر ارسالی کاربر
              </p>

              <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585]">
                {Math.min(request.images?.length ?? 0, 5).toLocaleString(
                  "fa-IR"
                )}{" "}
                از ۵ تصویر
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
                    className="relative aspect-square overflow-hidden rounded-xl border border-[#E3C3A4]/70 dark:border-[#493024] bg-[#F5EBDD] dark:bg-[#302119] group"
                  >
                    <img
                      src={image}
                      alt={`تصویر شماره ${index + 1} درخواست مرجوعی`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  </a>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 py-7 rounded-xl border border-dashed border-[#E3C3A4] dark:border-[#493024] bg-[#F8F2EA] dark:bg-[#2A1B16]">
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
              {request.description}
            </p>
          </div>

          {/* Admin Message */}

          {request.status === "pending" ? (
            <div className="rounded-xl border border-[#E3C3A4]/60 dark:border-[#493024] bg-[#F5EBDD] dark:bg-[#2A1B16] p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="return-details-admin-message"
                  className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#9A8878] dark:text-[#A99585]"
                >
                  <MessageSquareText className="w-3.5 h-3.5 text-[#C68E58]" />
                  پیام ادمین به مشتری
                </label>

                <span className="text-[10px] font-bold text-rose-500">
                  الزامی
                </span>
              </div>

              <textarea
                id="return-details-admin-message"
                value={adminMessageDraft}
                onChange={(event) => onMessageChange(event.target.value)}
                rows={4}
                maxLength={1000}
                placeholder="توضیحات خود را برای مشتری بنویسید..."
                className="w-full resize-none rounded-xl p-3 text-xs leading-7 font-medium text-[#4A3022] dark:text-[#F0E3D8] placeholder:text-[#B5A091] dark:placeholder:text-[#806B5C] bg-white dark:bg-[#211510] border border-[#E3C3A4]/70 dark:border-[#493024] outline-none focus:border-[#C68E58] dark:focus:border-[#A96F43] focus:ring-2 focus:ring-[#C68E58]/10 transition-all"
              />

              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] text-[#A18B78] dark:text-[#A99585]">
                  برای تأیید یا رد درخواست، نوشتن توضیحات الزامی است.
                </p>

                <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] tabular-nums shrink-0">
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
        </div>

        {/* Details Modal Footer */}

        <div className="p-5 pt-0 shrink-0">
          {request.status === "pending" ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onDecision("approved")}
                disabled={!canSubmitMessage}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                تأیید درخواست
              </button>

              <button
                type="button"
                onClick={() => onDecision("rejected")}
                disabled={!canSubmitMessage}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-extrabold hover:bg-rose-600 hover:text-white hover:border-rose-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                رد درخواست
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="w-full px-4 py-3 rounded-xl bg-[#F2E6D8] dark:bg-[#352116] text-[#805536] dark:text-[#E5B98F] text-xs font-extrabold hover:bg-[#EBDDCA] dark:hover:bg-[#493021] transition-colors"
            >
              بستن
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
