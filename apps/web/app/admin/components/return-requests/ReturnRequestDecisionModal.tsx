
"use client";

import { Check, X, MessageSquareText } from "lucide-react";

import type { ReturnRequest, ReturnRequestStatus } from "./returnRequests.types";

interface ReturnRequestDecisionModalProps {
  request: ReturnRequest | null;
  decision: ReturnRequestStatus | null;
  adminMessageDraft: string;
  canSubmitMessage: boolean;
  onMessageChange: (message: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export function ReturnRequestDecisionModal({
  request,
  decision,
  adminMessageDraft,
  canSubmitMessage,
  onMessageChange,
  onClose,
  onConfirm,
}: ReturnRequestDecisionModalProps) {
  if (!request || !decision) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/50 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="return-decision-title"
        className="w-full max-w-md rounded-[1.5rem] overflow-hidden bg-[#FCF9F5] dark:bg-[#211510] border border-[#E3C3A4]/70 dark:border-[#493024] shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#E3C3A4]/50 dark:border-[#493024] bg-[#F7F0E7] dark:bg-[#2B1D16]">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${
                decision === "approved"
                  ? "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400"
              }`}
            >
              {decision === "approved" ? (
                <Check className="w-5 h-5" />
              ) : (
                <X className="w-5 h-5" />
              )}
            </div>

            <div className="min-w-0">
              <h3
                id="return-decision-title"
                className="font-black text-[#4A3022] dark:text-[#F0E3D8]"
              >
                {decision === "approved"
                  ? "تأیید درخواست مرجوعی"
                  : "رد درخواست مرجوعی"}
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

        <div className="p-5 space-y-4">
          <div className="rounded-xl bg-[#F5EBDD] dark:bg-[#302119] p-3">
            <p className="text-xs font-extrabold text-[#4A3022] dark:text-[#F0E3D8]">
              {request.product}
            </p>

            <p className="text-[11px] font-medium text-[#9A8878] dark:text-[#A99585] mt-1">
              مشتری: {request.customer}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="return-admin-message"
                className="flex items-center gap-1.5 text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9]"
              >
                <MessageSquareText className="w-4 h-4 text-[#C68E58]" />
                توضیحات ادمین برای مشتری
              </label>

              <span className="text-[10px] font-bold text-rose-500">
                الزامی
              </span>
            </div>

            <textarea
              id="return-admin-message"
              autoFocus
              value={adminMessageDraft}
              onChange={(event) => onMessageChange(event.target.value)}
              rows={5}
              maxLength={1000}
              placeholder={
                decision === "approved"
                  ? "توضیحات مربوط به تأیید درخواست را بنویسید..."
                  : "دلیل رد درخواست را برای مشتری بنویسید..."
              }
              className="w-full resize-none rounded-xl p-3 text-xs leading-7 font-medium text-[#4A3022] dark:text-[#F0E3D8] placeholder:text-[#B5A091] dark:placeholder:text-[#806B5C] bg-white dark:bg-[#2A1B16] border border-[#E3C3A4]/70 dark:border-[#493024] outline-none focus:border-[#C68E58] dark:focus:border-[#A96F43] focus:ring-2 focus:ring-[#C68E58]/10 transition-all"
            />

            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] text-[#A18B78] dark:text-[#A99585]">
                ثبت توضیحات برای ادامه الزامی است.
              </p>

              <span className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] tabular-nums shrink-0">
                {adminMessageDraft.length}/۱۰۰۰
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 pt-0 flex items-center gap-2">
          <button
            type="button"
            disabled={!canSubmitMessage}
            onClick={onConfirm}
            className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white text-xs font-extrabold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
              decision === "approved"
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-rose-600 hover:bg-rose-700"
            }`}
          >
            {decision === "approved"
              ? "تأیید نهایی درخواست"
              : "رد نهایی درخواست"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-3 rounded-xl bg-[#F2E6D8] dark:bg-[#352116] text-[#805536] dark:text-[#E5B98F] text-xs font-extrabold hover:bg-[#EBDDCA] dark:hover:bg-[#493021] transition-colors"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
