
"use client";

import { Check } from "lucide-react";

interface FilterCheckboxListProps {
  items: string[] | { id: string | number; title: string }[];
  selectedItems: string[];
  onToggle: (item: string) => void;
}

export function FilterCheckboxList({
  items,
  selectedItems,
  onToggle,
}: FilterCheckboxListProps) {
  return (
    <div className="flex flex-col gap-3.5 py-1">
      {items.map((item) => {
        const title = typeof item === "string" ? item : item.title;
        const key = typeof item === "string" ? item : item.id;
        const isChecked = selectedItems.includes(title);

        return (
          <label
            key={key}
            className="
              flex items-center justify-between
              cursor-pointer
              group
              gap-3
            "
          >
            <span
              className={`
                text-[12px]
                font-semibold
                leading-6
                transition-colors
                ${
                  isChecked
                    ? "text-[#A96F43] dark:text-[#C68E58]"
                    : "text-[#493326] dark:text-[#EAE0D5] group-hover:text-[#A96F43] dark:group-hover:text-[#C68E58]"
                }
              `}
            >
              {title}
            </span>

            <div className="relative flex items-center shrink-0">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onToggle(title)}
                className="sr-only"
              />

              <div
                className={`
                  w-[19px] h-[19px]
                  rounded-[6px]
                  border
                  flex items-center justify-center
                  transition-all
                  duration-200
                  ${
                    isChecked
                      ? "bg-[#A96F43] border-[#A96F43] dark:bg-[#C68E58] dark:border-[#C68E58] shadow-[0_2px_6px_rgba(169,111,67,0.2)]"
                      : "bg-white dark:bg-[#231713] border-[#E1D2C3] dark:border-[#493127] group-hover:border-[#A96F43] dark:group-hover:border-[#C68E58]"
                  }
                `}
              >
                <Check
                  className={`
                    w-3.5 h-3.5
                    text-white
                    transition-all
                    duration-200
                    ${
                      isChecked
                        ? "scale-100 opacity-100"
                        : "scale-75 opacity-0"
                    }
                  `}
                  strokeWidth={3.5}
                />
              </div>
            </div>
          </label>
        );
      })}
    </div>
  );
}
