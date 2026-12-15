
"use client";

import { useState, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface FilterAccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
  maxHeight?: string;
}

export function FilterAccordion({
  title,
  defaultOpen = true,
  children,
  maxHeight = "max-h-[2000px]",
}: FilterAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="transition-colors">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="
          flex items-center justify-between
          w-full
          group
          py-1
          text-right
        "
      >
        <span className="
          text-[13px]
          font-extrabold
          text-[#493326]
          dark:text-[#EAE0D5]
          group-hover:text-[#A96F43]
          dark:group-hover:text-[#C68E58]
          transition-colors
        ">
          {title}
        </span>

        <span className="
          w-7 h-7
          rounded-lg
          bg-[#F8F1EA]
          dark:bg-[#302019]
          flex items-center justify-center
          group-hover:bg-[#F0E2D4]
          dark:group-hover:bg-[#3A2921]
          transition-colors
        ">
          <ChevronDown
            className={`
              w-4 h-4
              text-[#A96F43]
              dark:text-[#C68E58]
              transition-transform
              duration-300
              ${isOpen ? "rotate-180" : ""}
            `}
          />
        </span>
      </button>

      <div
        className={`
          transition-all
          duration-500
          ease-in-out
          overflow-hidden
          ${
            isOpen
              ? `${maxHeight} mt-4 opacity-100`
              : "max-h-0 opacity-0"
          }
        `}
      >
        {children}
      </div>
    </div>
  );
}
