
"use client";

import { useState } from "react";
import {
  MessageSquareText,
  Clock,
  Flag,
  Check,
  X,
  Trash2,
  Star,
  CalendarDays,
  Coffee,
  XCircle,
  FileText,
  AlertTriangle,
} from "lucide-react";

import type {
  UserComment,
  UserCommentStatus,
} from "./userComments.types";

// ==========================================
// Types
// ==========================================

type FilterType = Extract<UserCommentStatus, "pending" | "reported">;

type UserCommentsListProps = {
  comments: UserComment[];
  removingCommentIds: string[];
  onApprove: (comment: UserComment) => void;
  onReject: (comment: UserComment) => void;
  onDelete: (comment: UserComment) => void;
};

// ==========================================
// Constants
// ==========================================

const FILTERS: {
  id: FilterType;
  label: string;
}[] = [
  { id: "pending", label: "در انتظار تأیید" },
  { id: "reported", label: "گزارش‌شده" },
];

const STATUS_CONFIG = {
  pending: {
    label: "در انتظار تأیید",
    className:
      "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    icon: Clock,
  },
  reported: {
    label: "گزارش‌شده",
    className:
      "bg-red-50 text-red-700 border border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20",
    icon: Flag,
  },
  approved: {
    label: "تأییدشده",
    className:
      "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    icon: Check,
  },
};

// ==========================================
// Component
// ==========================================

export function UserCommentsList({
  comments,
  removingCommentIds,
  onApprove,
  onReject,
  onDelete,
}: UserCommentsListProps) {
  const [activeFilter, setActiveFilter] =
    useState<FilterType>("pending");

  const [selectedReportComment, setSelectedReportComment] =
    useState<UserComment | null>(null);

  const [selectedDeleteComment, setSelectedDeleteComment] =
    useState<UserComment | null>(null);

  const filteredComments = comments.filter(
    (comment) => comment.status === activeFilter
  );

  const filterCounts: Record<FilterType, number> = {
    pending: comments.filter((item) => item.status === "pending").length,
    reported: comments.filter((item) => item.status === "reported").length,
  };

  const confirmDelete = () => {
    if (!selectedDeleteComment) return;

    onDelete(selectedDeleteComment);
    setSelectedDeleteComment(null);
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? "bg-[#76563F] text-white shadow-md shadow-[#76563F]/15"
                  : "bg-white dark:bg-[#211713] border border-[#EDE3D9] dark:border-[#3B2B23] text-[#806B5A] dark:text-[#BBA99A] hover:bg-[#F8F3EE] dark:hover:bg-[#30221B]"
              }`}
            >
              {filter.label}

              <span
                className={`text-[10px] min-w-5 h-5 px-1 rounded-md flex items-center justify-center ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#F3EAE1] dark:bg-[#3B2B23] text-[#8C7A6B] dark:text-[#C4AD98]"
                }`}
              >
                {filterCounts[filter.id].toLocaleString("fa-IR")}
              </span>
            </button>
          );
        })}
      </div>

      {/* List Container */}
      <div className="rounded-2xl border border-[#EDE3D9] dark:border-[#3B2B23] bg-white dark:bg-[#211713] overflow-hidden">
        {/* List Header */}
        <div className="px-4 py-3 border-b border-[#EDE3D9] dark:border-[#3B2B23] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-[#A8794E]" />

            <h3 className="text-sm font-black text-[#4A3022] dark:text-[#EAE0D5]">
              لیست نظرات
            </h3>
          </div>

          <span className="text-[11px] font-bold text-[#A18F80]">
            {filteredComments.length.toLocaleString("fa-IR")} نظر
          </span>
        </div>

        {/* Scrollable Comments */}
        <div className="h-[300px] overflow-y-auto overscroll-contain">
          {filteredComments.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <MessageSquareText className="w-8 h-8 text-[#C6B4A3] mb-2" />

              <p className="text-sm font-bold text-[#6F5747] dark:text-[#D5C5B8]">
                نظری در این بخش وجود ندارد
              </p>

              <p className="text-xs text-[#A18F80] mt-1">
                با ثبت نظرات جدید، موارد این بخش نمایش داده می‌شوند.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F0E8E0] dark:divide-[#382921]">
              {filteredComments.map((comment) => {
                const status = STATUS_CONFIG[comment.status];
                const StatusIcon = status.icon;
                const isRemoving = removingCommentIds.includes(comment.id);

                return (
                  <div
                    key={comment.id}
                    data-user-comment-id={comment.id}
                    className={`px-4 py-3 hover:bg-[#FCF9F5] dark:hover:bg-[#2A1D17]/60 transition-all duration-300 ${
                      isRemoving
                        ? "opacity-0 translate-x-6 scale-[0.985] pointer-events-none"
                        : "opacity-100 translate-x-0 scale-100"
                    }`}
                  >
                    <div className="flex flex-col gap-2.5">
                      {/* User and Status */}
                      <div className="flex items-start justify-between gap-3">
                        {/* User Info */}
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={comment.userAvatar}
                            alt={comment.userName}
                            className="w-9 h-9 rounded-full object-cover border border-[#EDE3D9] dark:border-[#3B2B23]"
                          />

                          <div className="min-w-0">
                            <p className="font-bold text-xs text-[#4A3022] dark:text-[#EAE0D5] truncate">
                              {comment.userName}
                            </p>

                            <div className="flex items-center gap-1 mt-0.5 text-[10px] text-[#A18F80]">
                              <CalendarDays className="w-3 h-3" />
                              {comment.date}
                            </div>
                          </div>
                        </div>

                        {/* Status and Actions */}
                        <div className="shrink-0 flex flex-col items-end gap-2">
                          <span
                            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold ${status.className}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {status.label}
                          </span>

                          {/* Pending Actions */}
                          {comment.status === "pending" && (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => onApprove(comment)}
                                disabled={isRemoving}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-[11px] font-bold hover:bg-green-100 dark:hover:bg-green-500/20 transition-colors disabled:opacity-50"
                              >
                                <Check className="w-3 h-3" />
                                تأیید
                              </button>

                              <button
                                onClick={() => onReject(comment)}
                                disabled={isRemoving}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 text-[11px] font-bold hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors disabled:opacity-50"
                              >
                                <X className="w-3 h-3" />
                                رد
                              </button>
                            </div>
                          )}

                          {/* Reported Actions */}
                          {comment.status === "reported" && (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() =>
                                  setSelectedReportComment(comment)
                                }
                                disabled={isRemoving}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-400 text-[11px] font-bold hover:bg-amber-100 dark:hover:bg-amber-500/20 transition-colors disabled:opacity-50"
                              >
                                <Flag className="w-3 h-3" />
                                جزئیات گزارش

                                <span className="px-1.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-500/20 text-[10px]">
                                  {comment.reports.length.toLocaleString("fa-IR")}
                                </span>
                              </button>

                              <button
                                onClick={() =>
                                  setSelectedDeleteComment(comment)
                                }
                                disabled={isRemoving}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-600 dark:bg-red-500/15 text-white dark:text-red-400 border border-red-600 dark:border-red-500/20 text-[11px] font-bold hover:bg-red-700 dark:hover:bg-red-500/25 transition-colors disabled:opacity-50"
                              >
                                <Trash2 className="w-3 h-3" />
                                حذف نظر
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Product */}
                      <div className="flex items-center gap-1.5 text-[11px] text-[#806B5A] dark:text-[#BBA99A]">
                        <Coffee className="w-3.5 h-3.5 text-[#A8794E]" />
                        <span className="font-bold">محصول:</span>
                        <span className="truncate">{comment.productName}</span>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className={`w-3.5 h-3.5 ${
                              index < comment.rating
                                ? "fill-[#E9A23B] text-[#E9A23B]"
                                : "text-[#E5DCD3] dark:text-[#574538]"
                            }`}
                          />
                        ))}

                        <span className="text-[10px] font-bold text-[#8C7A6B] mr-1">
                          {comment.rating.toLocaleString("fa-IR")} از ۵
                        </span>
                      </div>

                      {/* Comment */}
                      <p className="text-xs leading-6 text-[#6F5747] dark:text-[#D5C5B8] line-clamp-2">
                        {comment.comment}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Report Details Modal */}
      {selectedReportComment && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
          onClick={() => setSelectedReportComment(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#211713] border border-[#EDE3D9] dark:border-[#3B2B23] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(event) => event.stopPropagation()}
            dir="rtl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EDE3D9] dark:border-[#3B2B23]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center">
                  <Flag className="w-4 h-4 text-red-600 dark:text-red-400" />
                </div>

                <div>
                  <h3 className="text-sm font-black text-[#4A3022] dark:text-[#EAE0D5]">
                    جزئیات گزارش‌ها
                  </h3>

                  <p className="text-[10px] text-[#A18F80] mt-0.5">
                    {selectedReportComment.reports.length.toLocaleString("fa-IR")} گزارش برای این نظر
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedReportComment(null)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#8C7A6B] hover:bg-[#F5EEE7] dark:hover:bg-[#35251D] transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Comment Info */}
            <div className="px-5 py-3 bg-[#FCF9F5] dark:bg-[#2A1D17]/60 border-b border-[#EDE3D9] dark:border-[#3B2B23]">
              <p className="text-xs font-bold text-[#4A3022] dark:text-[#EAE0D5]">
                {selectedReportComment.userName}
              </p>

              <p className="text-[11px] text-[#8C7A6B] mt-1">
                {selectedReportComment.productName}
              </p>
            </div>

            {/* Reports */}
            <div className="max-h-[320px] overflow-y-auto p-4 space-y-2.5">
              {selectedReportComment.reports.map((report, index) => (
                <div
                  key={report.id}
                  className="rounded-xl border border-[#F0E3DA] dark:border-[#493128] bg-[#FFFCF9] dark:bg-[#2A1D17] p-3"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="flex items-center gap-1.5 text-[11px] font-black text-red-700 dark:text-red-300">
                      <span className="w-5 h-5 rounded-md bg-red-50 dark:bg-red-500/10 flex items-center justify-center">
                        {(index + 1).toLocaleString("fa-IR")}
                      </span>

                      گزارش شماره {(index + 1).toLocaleString("fa-IR")}
                    </span>

                    <span className="text-[10px] text-[#A18F80]">
                      {report.date}
                    </span>
                  </div>

                  <div className="flex items-start gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#A8794E] mt-0.5 shrink-0" />

                    <p className="text-xs leading-6 text-[#6F5747] dark:text-[#D5C5B8]">
                      {report.reason}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-[#EDE3D9] dark:border-[#3B2B23] flex justify-end">
              <button
                onClick={() => setSelectedReportComment(null)}
                className="px-4 py-2 rounded-xl bg-[#76563F] hover:bg-[#62452F] text-white text-xs font-bold transition-colors"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {selectedDeleteComment && (
        <div
          className="fixed inset-0 z-[160] flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
          onClick={() => setSelectedDeleteComment(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#211713] border border-[#EDE3D9] dark:border-[#3B2B23] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(event) => event.stopPropagation()}
            dir="rtl"
          >
            <div className="p-5 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>

              <h3 className="text-base font-black text-[#4A3022] dark:text-[#EAE0D5]">
                حذف دائمی نظر
              </h3>

              <p className="text-xs leading-6 text-[#806B5A] dark:text-[#BBA99A] mt-3">
                آیا مطمئن هستید که می‌خواهید نظر ثبت‌شده توسط{" "}
                <span className="font-black text-[#4A3022] dark:text-[#EAE0D5]">
                  {selectedDeleteComment.userName}
                </span>{" "}
                را حذف کنید؟
              </p>

              <p className="text-[11px] font-bold text-red-600 dark:text-red-400 mt-2">
                این عملیات دائمی است و امکان بازگردانی نظر وجود ندارد.
              </p>
            </div>

            <div className="flex items-center gap-2 p-4 border-t border-[#EDE3D9] dark:border-[#3B2B23]">
              <button
                onClick={() => setSelectedDeleteComment(null)}
                className="flex-1 py-2.5 rounded-xl bg-[#F5EEE7] dark:bg-[#35251D] text-[#806B5A] dark:text-[#D5C5B8] text-xs font-bold hover:bg-[#EDE3D9] dark:hover:bg-[#49352A] transition-colors"
              >
                انصراف
              </button>

              <button
                onClick={confirmDelete}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                بله، حذف شود
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
