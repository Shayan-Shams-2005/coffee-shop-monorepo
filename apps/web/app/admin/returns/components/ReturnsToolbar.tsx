
"use client";

import { Search, SlidersHorizontal, ArrowUpDown, X } from "lucide-react";

import {
  RETURN_STATUS_OPTIONS,
  RETURN_SORT_OPTIONS,
} from "../constants";

import type {
  ReturnSortType,
  ReturnStatusFilter,
} from "../types";

interface ReturnsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: ReturnStatusFilter;
  onStatusChange: (value: ReturnStatusFilter) => void;
  sortType: ReturnSortType;
  onSortChange: (value: ReturnSortType) => void;
  resultCount: number;
}

export function ReturnsToolbar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sortType,
  onSortChange,
  resultCount,
}: ReturnsToolbarProps) {
  return (
    <section
      className="
        rounded-2xl
        bg-[#FCF9F5] dark:bg-[#1A0F0C]
        border border-[#E3C3A4]/60 dark:border-[#3C2317]
        p-4 sm:p-5
        space-y-4
      "
      dir="rtl"
    >
      {/* Search & Sort */}

      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A18B78] dark:text-[#A99585]" />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="جست‌وجو بر اساس شناسه، نام مشتری یا محصول..."
            className="
              w-full h-11
              pr-10 pl-10
              rounded-xl
              bg-white dark:bg-[#241711]
              border border-[#E3C3A4]/70 dark:border-[#493024]
              text-sm font-medium
              text-[#4A3022] dark:text-[#F0E3D8]
              placeholder:text-[#B5A091] dark:placeholder:text-[#806B5C]
              outline-none
              focus:border-[#C68E58]
              focus:ring-2 focus:ring-[#C68E58]/10
              transition-all
            "
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="پاک کردن جست‌وجو"
              className="
                absolute left-3 top-1/2 -translate-y-1/2
                w-6 h-6 rounded-lg
                flex items-center justify-center
                text-[#A18B78] hover:text-rose-500
                hover:bg-rose-50 dark:hover:bg-rose-500/10
                transition-colors
              "
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:flex-none">
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A18B78] dark:text-[#A99585] pointer-events-none" />

            <select
              value={sortType}
              onChange={(event) =>
                onSortChange(event.target.value as ReturnSortType)
              }
              className="
                w-full lg:w-40 h-11
                appearance-none
                pr-9 pl-8
                rounded-xl
                bg-white dark:bg-[#241711]
                border border-[#E3C3A4]/70 dark:border-[#493024]
                text-xs font-bold
                text-[#725C4B] dark:text-[#D0BBA9]
                outline-none cursor-pointer
                focus:border-[#C68E58]
                transition-all
              "
            >
              {RETURN_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div
            className="
              h-11 px-3.5
              flex items-center justify-center gap-2
              rounded-xl
              bg-[#F5EBDD] dark:bg-[#352116]
              text-[#A96F43] dark:text-[#D9A477]
              text-xs font-extrabold
              whitespace-nowrap
            "
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{resultCount.toLocaleString("fa-IR")} درخواست</span>
          </div>
        </div>
      </div>

      {/* Status Filters */}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <span className="text-xs font-extrabold text-[#9A8878] dark:text-[#A99585] shrink-0">
          وضعیت درخواست:
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {RETURN_STATUS_OPTIONS.map((option) => {
            const isActive = statusFilter === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onStatusChange(option.value)}
                className={`
                  px-3.5 py-2
                  rounded-xl
                  text-xs font-extrabold
                  border
                  transition-all duration-200
                  active:scale-95
                  ${
                    isActive
                      ? "bg-[#A96F43] border-[#A96F43] text-white shadow-sm shadow-[#A96F43]/15"
                      : "bg-white dark:bg-[#241711] border-[#E3C3A4]/60 dark:border-[#493024] text-[#8C7A6B] dark:text-[#B9A18F] hover:border-[#C68E58] hover:text-[#A96F43] dark:hover:text-[#D9A477]"
                  }
                `}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
