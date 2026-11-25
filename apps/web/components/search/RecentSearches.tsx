
"use client";

import { Clock3, Trash2, ArrowLeft } from "lucide-react";

type RecentSearchesProps = {
  recentSearches: string[];
  onQuickSearch: (value: string) => void;
  onClear: () => void;
};

export function RecentSearches({
  recentSearches,
  onQuickSearch,
  onClear,
}: RecentSearchesProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h3
          className="
            flex items-center gap-2
            text-sm font-black
            text-[#493225]
            dark:text-[#F0E0D0]
          "
        >
          <Clock3
            className="
              w-4 h-4
              text-[#B9783F]
              dark:text-[#D99A5B]
            "
          />
          جستجوهای اخیر
        </h3>

        {recentSearches.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="
              flex items-center gap-1.5
              text-xs font-medium
              text-[#987B61]
              dark:text-[#A88D77]
              hover:text-rose-500
              dark:hover:text-rose-400
              transition-colors
            "
          >
            <Trash2 className="w-3.5 h-3.5" />
            پاک کردن
          </button>
        )}
      </div>

      {recentSearches.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {recentSearches.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onQuickSearch(item)}
              className="
                flex items-center gap-2
                px-3 py-2
                rounded-full
                border
                border-[#E0C9B0]
                dark:border-[#60432E]
                bg-[#F3E8DA]
                dark:bg-[#30231B]
                text-xs sm:text-sm
                text-[#694B35]
                dark:text-[#E2C8AE]
                hover:border-[#B9783F]
                dark:hover:border-[#C68E58]
                hover:bg-[#EBDAC6]
                dark:hover:bg-[#3B2A1F]
                hover:text-[#A96834]
                dark:hover:text-[#E5A66B]
                transition-colors
              "
            >
              {item}
              <ArrowLeft className="w-3 h-3" />
            </button>
          ))}
        </div>
      ) : (
        <div
          className="
            flex items-center gap-2
            rounded-xl
            border border-dashed
            border-[#E0C9B0]
            dark:border-[#60432E]
            bg-[#F8F0E6]
            dark:bg-[#2A201A]
            px-3 py-3
            text-xs
            text-[#987B61]
            dark:text-[#A88D77]
          "
        >
          <Clock3 className="w-4 h-4 shrink-0 opacity-70" />
          هنوز جست‌وجویی انجام نداده‌اید.
        </div>
      )}
    </section>
  );
}
