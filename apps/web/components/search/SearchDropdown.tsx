
"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { SearchApi } from "./api";

import { SearchBar } from "./SearchBar";
import { SearchResults } from "./SearchResults";
import { RecentSearches } from "./RecentSearches";
import { TrendingSearches } from "./TrendingSearches";
import { SearchBackdrop } from "./SearchBackdrop";

import { RECENT_SEARCHES_KEY } from "./search.constants";

export function SearchDropdown() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchBarRef = useRef<HTMLFormElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load recent searches
  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setRecentSearches(
            parsed.filter(
              (item): item is string => typeof item === "string"
            )
          );
        }
      }
    } catch {
      setRecentSearches([]);
    }
  }, []);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Live search with debounce
  useEffect(() => {
    let cancelled = false;

    if (!query.trim()) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const timerId = setTimeout(async () => {
      try {
        const data = await SearchApi.searchProducts(query);

        if (!cancelled) {
          setResults(data.items || data || []);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Search error:", error);
          setResults([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, 450);

    return () => {
      cancelled = true;
      clearTimeout(timerId);
    };
  }, [query]);

  // Save recent searches
  const saveRecentSearch = (value: string) => {
    const normalized = value.trim();

    if (!normalized) return;

    const updated = [
      normalized,
      ...recentSearches.filter(
        (item) => item.toLowerCase() !== normalized.toLowerCase()
      ),
    ].slice(0, 5);

    setRecentSearches(updated);

    try {
      localStorage.setItem(
        RECENT_SEARCHES_KEY,
        JSON.stringify(updated)
      );
    } catch {
      // Ignore storage errors
    }
  };

  // Clear search
  const clearSearch = () => {
    setQuery("");
    setIsOpen(true);

    requestAnimationFrame(() => {
      const input = inputRef.current;

      if (input) {
        input.focus();
        input.setSelectionRange(0, 0);
      }
    });
  };

  // Submit search
  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = query.trim();

    if (!value) return;

    saveRecentSearch(value);
    setIsOpen(false);

    router.push(`/shop?search=${encodeURIComponent(value)}`);
  };

  // Quick search
  const handleQuickSearch = (value: string) => {
    setQuery(value);
    saveRecentSearch(value);
    setIsOpen(false);

    router.push(`/shop?search=${encodeURIComponent(value)}`);
  };

  // Clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);

    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div
        ref={containerRef}
        dir="rtl"
        className="relative z-[201] w-full max-w-[560px] min-w-0"
      >
        {/* Search Bar */}
        <SearchBar
          isOpen={isOpen}
          query={query}
          inputRef={inputRef}
          searchBarRef={searchBarRef}
          onSubmit={handleSearchSubmit}
          onFocus={() => setIsOpen(true)}
          onChange={(value) => {
            setQuery(value);
            setIsOpen(true);
          }}
          onClear={clearSearch}
        />

        {/* Search Dropdown */}
        {isOpen && (
          <div
            ref={dropdownRef}
            className="
              absolute
              top-[-8px]
              right-[-16px]
              z-[200]
              w-[calc(100%+32px)]
              max-h-[min(70vh,440px)]
              pt-16
              overflow-y-auto
              overscroll-contain
              rounded-[22px]
              border
              border-[#DCC4AB]
              dark:border-[#4A3325]
              bg-[#FFF9F1]
              dark:bg-[#1E1713]
              shadow-[0_15px_45px_rgba(74,48,34,0.16)]
              dark:shadow-[0_15px_45px_rgba(0,0,0,0.35)]
              animate-in
              fade-in
              slide-in-from-top-2
              duration-200
              max-sm:right-[-8px]
              max-sm:w-[calc(100%+16px)]
            "
          >
            {query.trim() ? (
              <SearchResults
                query={query}
                results={results}
                isLoading={isLoading}
                onClose={closeDropdown}
              />
            ) : (
              <div className="px-4 pb-5 sm:px-5 sm:pb-6 space-y-6">
                {/* Recent Searches */}
                <RecentSearches
                  recentSearches={recentSearches}
                  onQuickSearch={handleQuickSearch}
                  onClear={clearRecentSearches}
                />

                {/* Trending Searches */}
                <TrendingSearches
                  onQuickSearch={handleQuickSearch}
                />

                {/* Advertisement Banner */}
                <div
                  className="
                    pt-4
                    border-t
                    border-[#E5D3C0]
                    dark:border-[#4A3325]
                  "
                >
                  <img
                    src="/banners/1.jpg"
                    alt="بنر تبلیغاتی نئو کافه"
                    className="
                      block
                      w-full
                      h-[140px]
                      mx-auto
                      rounded-xl
                      object-cover
                    "
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Page Backdrop */}
      <SearchBackdrop
        isOpen={isOpen}
        searchBarRef={searchBarRef}
        dropdownRef={dropdownRef}
        onClose={closeDropdown}
      />
    </>
  );
}
