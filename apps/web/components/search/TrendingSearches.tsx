
"use client";

import { TrendingUp } from "lucide-react";
import { TRENDING_SEARCHES } from "./search.constants";

type TrendingSearchesProps = {
  onQuickSearch: (value: string) => void;
};

export function TrendingSearches({
  onQuickSearch,
}: TrendingSearchesProps) {
  return (
    <section>
      <h3
        className="
          flex items-center gap-2
          text-sm font-black
          text-[#493225]
          dark:text-[#F0E0D0]
          mb-3
        "
      >
        <TrendingUp
          className="
            w-4 h-4
            text-[#B9783F]
            dark:text-[#D99A5B]
          "
        />
        جستجوهای پرطرفدار
      </h3>

      <div className="flex flex-wrap gap-2">
        {TRENDING_SEARCHES.map((item) => (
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
              text-xs sm:text-sm font-medium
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
            <TrendingUp className="w-3 h-3 opacity-70" />
          </button>
        ))}
      </div>
    </section>
  );
}
