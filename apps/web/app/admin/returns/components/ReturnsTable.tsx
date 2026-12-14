
"use client";

import {
  Eye,
  Coffee,
  UserRound,
  CalendarDays,
  Package,
  RotateCcw,
  Inbox,
} from "lucide-react";

import { RETURN_STATUS_CONFIG } from "../constants";
import type { ReturnRequest } from "../types";

interface ReturnsTableProps {
  requests: ReturnRequest[];
  onViewDetails: (request: ReturnRequest) => void;
  onResetFilters: () => void;
}

export function ReturnsTable({
  requests,
  onViewDetails,
  onResetFilters,
}: ReturnsTableProps) {
  return (
    <section
      className="
        overflow-hidden
        rounded-[1.5rem]
        bg-[#FCF9F5] dark:bg-[#1A0F0C]
        border border-[#E3C3A4]/60 dark:border-[#3C2317]
        shadow-[0_4px_20px_rgba(198,142,88,0.04)]
      "
      dir="rtl"
    >
      {/* Table Header */}

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#E3C3A4]/40 dark:border-[#3C2317]">
        <div>
          <h2 className="text-sm font-black text-[#4A3022] dark:text-[#EAE0D5]">
            فهرست درخواست‌ها
          </h2>

          <p className="text-[11px] font-medium text-[#A18B78] dark:text-[#A99585] mt-1">
            مشاهده و بررسی درخواست‌های ثبت‌شده توسط مشتریان
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-lg bg-[#F5EBDD] dark:bg-[#352116] text-[#A96F43] dark:text-[#D9A477] text-[11px] font-extrabold">
          {requests.length.toLocaleString("fa-IR")} مورد
        </span>
      </div>

      {requests.length > 0 ? (
        <>
          {/* Desktop Table */}

          <div className="hidden xl:block overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="bg-[#F8F2EA] dark:bg-[#241711] text-[11px] font-extrabold text-[#9A8878] dark:text-[#A99585]">
                  <th className="px-5 py-4 whitespace-nowrap">شناسه درخواست</th>
                  <th className="px-5 py-4 whitespace-nowrap">مشتری</th>
                  <th className="px-5 py-4 whitespace-nowrap">محصول</th>
                  <th className="px-5 py-4 whitespace-nowrap">علت مرجوعی</th>
                  <th className="px-5 py-4 whitespace-nowrap">تاریخ ثبت</th>
                  <th className="px-5 py-4 whitespace-nowrap">وضعیت</th>
                  <th className="px-5 py-4 text-center whitespace-nowrap">عملیات</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E3C3A4]/35 dark:divide-[#3C2317]/80">
                {requests.map((request) => {
                  const status = RETURN_STATUS_CONFIG[request.status];
                  const StatusIcon = status.icon;

                  return (
                    <tr
                      key={request.id}
                      className="
                        hover:bg-[#F8F0E6]/60
                        dark:hover:bg-[#2A1B16]/50
                        transition-colors duration-200
                      "
                    >
                      <td className="px-5 py-4">
                        <span className="text-xs font-black text-[#A96F43] dark:text-[#D9A477] whitespace-nowrap">
                          {request.id}
                        </span>
                        <p className="text-[10px] text-[#A18B78] dark:text-[#A99585] mt-1">
                          سفارش: {request.orderId}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5 min-w-[130px]">
                          <div className="w-8 h-8 rounded-xl bg-[#F2E6D8] dark:bg-[#352116] flex items-center justify-center text-[#B77A45] dark:text-[#D9A477] shrink-0">
                            <UserRound className="w-4 h-4" />
                          </div>

                          <span className="text-xs font-bold text-[#4A3022] dark:text-[#EAE0D5] whitespace-nowrap">
                            {request.customer}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 min-w-[170px]">
                          <Coffee className="w-4 h-4 text-[#C68E58] shrink-0" />

                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#4A3022] dark:text-[#EAE0D5] truncate max-w-[190px]">
                              {request.product}
                            </p>

                            <p className="text-[10px] text-[#A18B78] dark:text-[#A99585] mt-1">
                              تعداد: {request.quantity.toLocaleString("fa-IR")}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9] whitespace-nowrap">
                          {request.reason}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C7A6B] dark:text-[#B9A18F] whitespace-nowrap">
                          <CalendarDays className="w-3.5 h-3.5" />
                          {request.time}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`
                            inline-flex items-center gap-1.5
                            px-2.5 py-1.5 rounded-lg border
                            text-[10px] font-extrabold whitespace-nowrap
                            ${status.className}
                          `}
                        >
                          <StatusIcon className="w-3.5 h-3.5" />
                          {status.label}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => onViewDetails(request)}
                            className="
                              inline-flex items-center justify-center gap-1.5
                              px-3 py-2 rounded-xl
                              bg-white dark:bg-[#2A1B16]
                              border border-[#E3C3A4]/60 dark:border-[#493024]
                              text-[#A96F43] dark:text-[#D9A477]
                              text-xs font-extrabold
                              hover:bg-[#C68E58] hover:border-[#C68E58]
                              hover:text-white
                              dark:hover:bg-[#A96F43] dark:hover:border-[#A96F43]
                              transition-all duration-200 active:scale-95
                            "
                          >
                            <Eye className="w-4 h-4" />
                            جزئیات
                          </button>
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
              const status = RETURN_STATUS_CONFIG[request.status];
              const StatusIcon = status.icon;

              return (
                <article
                  key={request.id}
                  className="p-4 sm:p-5 hover:bg-[#F8F0E6]/50 dark:hover:bg-[#2A1B16]/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116] text-[#B77A45] dark:text-[#D9A477]">
                        <Coffee className="w-5 h-5" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-black text-[#4A3022] dark:text-[#F0E3D8]">
                          {request.product}
                        </p>

                        <p className="text-[10px] font-bold text-[#A96F43] dark:text-[#D9A477] mt-1">
                          {request.id}
                        </p>

                        <p className="text-[10px] text-[#A18B78] dark:text-[#A99585] mt-1">
                          سفارش {request.orderId}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`
                        inline-flex items-center gap-1
                        px-2 py-1.5 rounded-lg border
                        text-[9px] font-extrabold whitespace-nowrap
                        ${status.className}
                      `}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {status.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div>
                      <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                        مشتری
                      </p>

                      <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                        {request.customer}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                        تاریخ ثبت
                      </p>

                      <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                        {request.time}
                      </p>
                    </div>

                    <div className="col-span-2">
                      <p className="text-[10px] font-bold text-[#A18B78] dark:text-[#A99585] mb-1">
                        علت مرجوعی
                      </p>

                      <p className="text-xs font-bold text-[#725C4B] dark:text-[#D0BBA9]">
                        {request.reason}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onViewDetails(request)}
                    className="
                      w-full mt-4
                      inline-flex items-center justify-center gap-2
                      px-3 py-2.5 rounded-xl
                      bg-[#F5EBDD] dark:bg-[#352116]
                      text-[#A96F43] dark:text-[#D9A477]
                      text-xs font-extrabold
                      hover:bg-[#EEDCC6] dark:hover:bg-[#442B1B]
                      transition-colors
                    "
                  >
                    <Eye className="w-4 h-4" />
                    مشاهده جزئیات درخواست
                  </button>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        /* Empty State */

        <div className="py-16 px-5 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-[#F2E6D8] dark:bg-[#352116] text-[#C68E58]">
            <Inbox className="w-8 h-8" />
          </div>

          <h3 className="mt-4 text-sm font-black text-[#4A3022] dark:text-[#EAE0D5]">
            درخواستی پیدا نشد
          </h3>

          <p className="mt-2 text-xs leading-6 text-[#9A8878] dark:text-[#A99585] max-w-sm">
            با معیارهای جست‌وجو یا فیلترهای انتخاب‌شده، درخواستی برای نمایش وجود ندارد.
          </p>

          <button
            type="button"
            onClick={onResetFilters}
            className="
              mt-5 inline-flex items-center gap-2
              px-4 py-2.5 rounded-xl
              bg-[#A96F43] hover:bg-[#8F5A34]
              text-white text-xs font-extrabold
              transition-colors
            "
          >
            <RotateCcw className="w-4 h-4" />
            پاک کردن فیلترها
          </button>
        </div>
      )}
    </section>
  );
}
