
"use client";

import Link from "next/link";
import {
  RotateCcw,
  ChevronLeft,
  Eye,
  Check,
  X,
  Coffee,
  CalendarDays,
} from "lucide-react";

import type {
  ReturnRequest,
  ReturnRequestStatus,
} from "./returnRequests.types";

import { STATUS_CONFIG } from "./returnRequests.constants";

interface ReturnRequestsListProps {
  requests: ReturnRequest[];
  removingRequestIds: string[];
  pendingCount: number;
  onOpenDetails: (request: ReturnRequest) => void;
  onOpenDecision: (
    request: ReturnRequest,
    decision: ReturnRequestStatus
  ) => void;
}

export function ReturnRequestsList({
  requests,
  removingRequestIds,
  pendingCount,
  onOpenDetails,
  onOpenDecision,
}: ReturnRequestsListProps) {
  return (
    <section dir="rtl" className="space-y-5 min-w-0">
      {/* Section Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-1.5 h-7 rounded-full bg-[#C68E58] shrink-0" />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-black text-[#4A3022] dark:text-[#EAE0D5]">
                درخواست‌های مرجوعی
              </h2>

              {pendingCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full text-[11px] font-black text-amber-700 bg-amber-100 dark:text-amber-300 dark:bg-amber-500/15">
                  {pendingCount.toLocaleString("fa-IR")}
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
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold text-[#A96F43] dark:text-[#D9A477] bg-[#F5EBDD] dark:bg-[#352116] hover:bg-[#EEDCC6] dark:hover:bg-[#442B1B] transition-all duration-300 group shrink-0 cursor-pointer"
        >
          مشاهده همه
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
        </Link>
      </div>

      {/* Requests Table */}

      <div className="overflow-hidden rounded-[1.5rem] bg-[#FCF9F5] dark:bg-[#1A0F0C] border border-[#E3C3A4]/60 dark:border-[#3C2317] shadow-[0_4px_20px_rgba(198,142,88,0.04)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
        {requests.length > 0 ? (
          <>
            {/* Desktop Table */}

            <div className="hidden xl:block w-full">
              <table className="w-full table-fixed text-right">
                <colgroup>
                  <col className="w-[12%]" />
                  <col className="w-[12%]" />
                  <col className="w-[15%]" />
                  <col className="w-[17%]" />
                  <col className="w-[11%]" />
                  <col className="w-[12%]" />
                  <col className="w-[12%]" />
                  <col className="w-[9%]" />
                </colgroup>

                <thead>
                  <tr className="bg-[#F8F2EA] dark:bg-[#241711] text-[11px] font-extrabold text-[#9A8878] dark:text-[#A99585] border-b border-[#E3C3A4]/40 dark:border-[#3C2317]">
                    <th className="px-3 py-4">شناسه درخواست</th>
                    <th className="px-3 py-4">مشتری</th>
                    <th className="px-3 py-4">محصول</th>
                    <th className="px-3 py-4">علت مرجوعی</th>
                    <th className="px-3 py-4">زمان ثبت</th>
                    <th className="px-3 py-4">مبلغ (تومان)</th>
                    <th className="px-3 py-4">وضعیت</th>
                    <th className="px-3 py-4 text-center">عملیات</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E3C3A4]/35 dark:divide-[#3C2317]/80">
                  {requests.map((request) => {
                    const status = STATUS_CONFIG[request.status];
                    const StatusIcon = status.icon;
                    const isRemoving = removingRequestIds.includes(request.id);

                    return (
                      <tr
                        key={request.id}
                        data-return-request-id={request.id}
                        className="hover:bg-[#F8F0E6]/60 dark:hover:bg-[#2A1B16]/50 transition-colors duration-200"
                      >
                        <td className="px-3 py-4">
                          <span className="inline-block px-2 py-1.5 rounded-lg bg-[#F5EBDD] dark:bg-[#352116] text-[11px] font-black text-[#A96F43] dark:text-[#D9A477]">
                            {request.id}
                          </span>
                        </td>

                        {/* Customer with Avatar */}
                        <td className="px-3 py-4">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={request.customerAvatar}
                              alt={request.customer}
                              className="w-8 h-8 rounded-xl shrink-0 object-cover border border-[#E3C3A4]/60 dark:border-[#493024]"
                            />

                            <span className="text-xs font-bold text-[#4A3022] dark:text-[#EAE0D5] break-words">
                              {request.customer}
                            </span>
                          </div>
                        </td>

                        <td className="px-3 py-4">
                          <div className="flex items-start gap-2 min-w-0">
                            <Coffee className="w-4 h-4 text-[#C68E58] shrink-0 mt-0.5" />

                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-[#4A3022] dark:text-[#EAE0D5] break-words">
                                {request.product}
                              </p>

                              <p className="text-[10px] text-[#A18B78] dark:text-[#A99585] mt-1">
                                تعداد: {request.quantity.toLocaleString("fa-IR")}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-3 py-4">
                          <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9] leading-6 break-words">
                            {request.reason}
                          </p>
                        </td>

                        <td className="px-3 py-4">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8C7A6B] dark:text-[#B9A18F]">
                            <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                            <span>{request.time}</span>
                          </span>
                        </td>

                        <td className="px-3 py-4">
                          <span className="text-xs font-extrabold text-[#725C4B] dark:text-[#D0BBA9] leading-6">
                            {request.price}
                          </span>
                        </td>

                        <td className="px-3 py-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-[10px] font-extrabold leading-5 ${status.className}`}
                          >
                            <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                            <span>{status.label}</span>
                          </span>
                        </td>

                        <td className="px-3 py-4">
                          <div className="flex flex-col items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onOpenDetails(request)}
                              disabled={isRemoving}
                              className="w-full inline-flex items-center justify-center gap-1 px-2 py-2 rounded-lg bg-white dark:bg-[#2A1B16] border border-[#E3C3A4]/60 dark:border-[#493024] text-[#A96F43] dark:text-[#D9A477] text-[10px] font-extrabold hover:bg-[#C68E58] hover:border-[#C68E58] hover:text-white transition-all disabled:opacity-50"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              جزئیات
                            </button>

                            {request.status === "pending" && !isRemoving && (
                              <div className="flex items-center gap-1 w-full">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenDecision(request, "approved")
                                  }
                                  aria-label="تأیید درخواست"
                                  title="تأیید درخواست"
                                  className="flex-1 inline-flex items-center justify-center py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenDecision(request, "rejected")
                                  }
                                  aria-label="رد درخواست"
                                  title="رد درخواست"
                                  className="flex-1 inline-flex items-center justify-center py-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white hover:border-rose-600 transition-colors"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile & Tablet Cards */}

            <div className="xl:hidden divide-y divide-[#E3C3A4]/35 dark:divide-[#3C2317]/80">
              {requests.map((request) => {
                const status = STATUS_CONFIG[request.status];
                const StatusIcon = status.icon;
                const isRemoving = removingRequestIds.includes(request.id);

                return (
                  <article
                    key={request.id}
                    data-return-request-id={request.id}
                    className="p-4 sm:p-5 hover:bg-[#F8F0E6]/50 dark:hover:bg-[#2A1B16]/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116] text-[#B77A45] dark:text-[#D9A477]">
                          <Coffee className="w-5 h-5" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-xs font-black text-[#4A3022] dark:text-[#F0E3D8] break-words">
                            {request.product}
                          </p>

                          <p className="text-[10px] font-bold text-[#A96F43] dark:text-[#D9A477] mt-1">
                            {request.id}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border text-[9px] font-extrabold whitespace-nowrap ${status.className}`}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {status.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-4 mt-4">
                      {/* Customer with Avatar */}
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                          مشتری
                        </p>

                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={request.customerAvatar}
                            alt={request.customer}
                            className="w-7 h-7 rounded-lg shrink-0 object-cover border border-[#E3C3A4]/60 dark:border-[#493024]"
                          />

                          <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9] break-words">
                            {request.customer}
                          </p>
                        </div>
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                          زمان ثبت
                        </p>

                        <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                          {request.time}
                        </p>
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                          تعداد
                        </p>

                        <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                          {request.quantity.toLocaleString("fa-IR")} عدد
                        </p>
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                          مبلغ
                        </p>

                        <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                          {request.price}
                        </p>
                      </div>

                      <div className="col-span-2 min-w-0">
                        <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                          علت مرجوعی
                        </p>

                        <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9] break-words leading-6">
                          {request.reason}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(request)}
                        disabled={isRemoving}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#F5EBDD] dark:bg-[#352116] text-[#A96F43] dark:text-[#D9A477] text-xs font-extrabold hover:bg-[#EEDCC6] dark:hover:bg-[#442B1B] transition-colors disabled:opacity-50"
                      >
                        <Eye className="w-4 h-4" />
                        جزئیات
                      </button>

                      {request.status === "pending" && !isRemoving && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenDecision(request, "approved")
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-colors"
                          >
                            تأیید
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              onOpenDecision(request, "rejected")
                            }
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-extrabold hover:bg-rose-600 hover:text-white hover:border-rose-600 transition-colors"
                          >
                            رد
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="py-16 px-5 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116] text-[#C68E58]">
              <RotateCcw className="w-7 h-7" />
            </div>

            <p className="mt-4 text-sm font-bold text-[#8C7A6B] dark:text-[#B9A18F]">
              درخواستی برای مرجوعی ثبت نشده است.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
