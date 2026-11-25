
"use client";

import type { FormEvent, RefObject } from "react";
import { Search, X } from "lucide-react";

type SearchBarProps = {
  isOpen: boolean;
  query: string;
  inputRef: RefObject<HTMLInputElement | null>;
  searchBarRef: RefObject<HTMLFormElement | null>;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onFocus: () => void;
  onChange: (value: string) => void;
  onClear: () => void;
};

export function SearchBar({
  isOpen,
  query,
  inputRef,
  searchBarRef,
  onSubmit,
  onFocus,
  onChange,
  onClear,
}: SearchBarProps) {
  return (
    <form
      ref={searchBarRef}
      onSubmit={onSubmit}
      className={`
        relative z-[201]
        flex items-center
        w-full
        h-11 sm:h-12
        rounded-full
        px-4 sm:px-5
        border
        transition-all duration-200
        ${
          isOpen
            ? `
              bg-[#F8F0E6]
              dark:bg-[#241914]
              border-[#B98555]
              dark:border-[#A66D3F]
              shadow-[0_0_0_3px_rgba(166,109,63,0.10)]
            `
            : `
              bg-[#F0E5D8]
              dark:bg-[#211A16]
              border-[#E0CCB8]
              dark:border-[#3D2B20]
              hover:bg-[#E9DAC9]
              dark:hover:bg-[#2B211B]
              hover:border-[#C49A73]
              dark:hover:border-[#60432E]
            `
        }
      `}
    >
      <button
        type="submit"
        aria-label="جستجو"
        className="
          shrink-0
          text-[#806044]
          dark:text-[#B99A7D]
          hover:text-[#B9783F]
          dark:hover:text-[#D99A5B]
          transition-colors
        "
      >
        <Search className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
      </button>

      <input
        ref={inputRef}
        type="text"
        dir="rtl"
        value={query}
        placeholder="جستجو در همه کالاها…"
        onFocus={onFocus}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
        style={{
          direction: "rtl",
          textAlign: "right",
          caretColor: "#B9783F",
        }}
        className="
          flex-1 min-w-0
          w-full h-full
          bg-transparent
          border-none
          outline-none
          px-3
          text-sm
          font-medium
          text-[#493225]
          dark:text-[#F0E0D0]
          placeholder:text-[#9B806B]
          dark:placeholder:text-[#907A69]
          placeholder:text-right
        "
      />

      {query && (
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={onClear}
          aria-label="پاک کردن جستجو"
          className="
            shrink-0
            p-1
            rounded-full
            text-[#90765F]
            dark:text-[#A88D77]
            hover:text-rose-500
            dark:hover:text-rose-400
            transition-colors
          "
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </form>
  );
}
