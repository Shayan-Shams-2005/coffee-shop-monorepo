
// cSpell:disable
"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { FilterAccordion } from "./FilterAccordion";
import { FilterCheckboxList } from "./FilterCheckboxList";
import { FilterPrice } from "./FilterPrice";

interface OffersSidebarProps {
  availableCategories: string[];
  availableBrands: string[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  selectedBrands: string[];
  toggleBrand: (brand: string) => void;
  minPrice: string;
  setMinPrice: (price: string) => void;
  maxPrice: string;
  setMaxPrice: (price: string) => void;
  MIN_ALLOWED_PRICE?: number;
  MAX_ALLOWED_PRICE: number;
  isCategoryOpen?: boolean;
  isBrandOpen?: boolean;

  // تنظیم موقعیت Sticky
  initialTop?: string;
  stickyTop?: string;
}

export function FilterSideBar({
  stickyTop = "calc(var(--header-sticky-offset, 124px) + 10px)",
  ...props
}: OffersSidebarProps) {
  const [isSticky, setIsSticky] = useState(false);

  const sidebarRef = useRef<HTMLElement>(null);

  const hasSelectedCategory =
    props.selectedCategories.length > 0 || props.isCategoryOpen;

  const hasSelectedBrand =
    props.selectedBrands.length > 0 || props.isBrandOpen;

  const updateStickyState = useCallback((topOffset: number) => {
    const sidebar = sidebarRef.current;

    if (!sidebar) return;

    const sidebarTop = sidebar.getBoundingClientRect().top;
    const shouldBeSticky = sidebarTop <= topOffset;

    setIsSticky((previous) =>
      previous === shouldBeSticky ? previous : shouldBeSticky
    );
  }, []);

  useEffect(() => {
    const probe = document.createElement("div");

    probe.style.position = "fixed";
    probe.style.top = stickyTop;
    probe.style.left = "0";
    probe.style.width = "1px";
    probe.style.height = "1px";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";

    document.body.appendChild(probe);

    let animationFrameId = 0;
    let topOffset = 0;

    const updateTopOffset = () => {
      const computedTop = window.getComputedStyle(probe).top;
      const parsedTop = Number.parseFloat(computedTop);

      topOffset = Number.isFinite(parsedTop) ? parsedTop : 0;
    };

    const handleScroll = () => {
      if (animationFrameId) return;

      animationFrameId = window.requestAnimationFrame(() => {
        updateStickyState(topOffset);
        animationFrameId = 0;
      });
    };

    const handleResize = () => {
      updateTopOffset();
      updateStickyState(topOffset);
    };

    updateTopOffset();
    updateStickyState(topOffset);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }

      probe.remove();
    };
  }, [stickyTop, updateStickyState]);

  return (
    <aside
      ref={sidebarRef}
      style={{ top: stickyTop }}
      data-sticky={isSticky}
      className="
        w-full
        lg:w-[280px]
        shrink-0
        self-start
        lg:sticky
        z-30
        transition-[top]
        duration-500
        ease-in-out
      "
    >
      <div
        dir="ltr"
        className="
          w-full
          max-h-[450px]
          lg:max-h-[550px]
          overflow-y-auto
          overscroll-none
          hover-scroll-trigger
          custom-scrollbar
          rounded-3xl
          border
          border-[#EDE2D6]
          dark:border-[#3A2921]
          bg-white
          dark:bg-[#1E1511]
          shadow-[0_4px_20px_rgba(74,48,30,0.04)]
          dark:shadow-[0_8px_30px_rgba(0,0,0,0.25)]
          transition-colors
          duration-300
        "
      >
        <div dir="rtl" className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#F0E7DE] dark:border-[#3A2921]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8F0E8] dark:bg-[#302019] flex items-center justify-center">
                <SlidersHorizontal className="w-[19px] h-[19px] text-[#A96F43] dark:text-[#C68E58]" />
              </div>

              <div className="flex flex-col gap-0.5">
                <h3 className="text-[16px] font-black text-[#342318] dark:text-[#EAE0D5]">
                  فیلتر محصولات
                </h3>

                <span className="text-[11px] font-medium text-[#A18B79] dark:text-[#8F796B]">
                  جستجو و محدود کردن نتایج
                </span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="pb-5 border-b border-[#F0E7DE] dark:border-[#3A2921]">
            <h4 className="text-[13px] font-extrabold text-[#493326] dark:text-[#EAE0D5] mb-3">
              جستجو در محصولات
            </h4>

            <div className="relative">
              <input
                type="text"
                placeholder="نام قهوه، برند و..."
                value={props.searchQuery}
                onChange={(e) => props.setSearchQuery(e.target.value)}
                style={{ textAlign: "right", direction: "rtl" }}
                className="
                  w-full h-11
                  border border-[#E8D8C8]
                  dark:border-[#493127]
                  rounded-xl
                  pr-3 pl-10
                  text-[13px]
                  font-medium
                  text-[#3D2616]
                  dark:text-[#EAE0D5]
                  placeholder-[#B5A394]
                  dark:placeholder-[#806D60]
                  bg-[#FFFCF9]
                  dark:bg-[#231713]
                  focus:outline-none
                  focus:border-[#B98254]
                  dark:focus:border-[#C68E58]
                  focus:ring-2
                  focus:ring-[#C68E58]/15
                  transition-all
                "
              />

              <Search className="w-[18px] h-[18px] text-[#A98A70] dark:text-[#8F796B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Categories */}
          <div className="pb-4 border-b border-[#F0E7DE] dark:border-[#3A2921]">
            <FilterAccordion
              title="دسته‌بندی محصولات"
              defaultOpen={!!hasSelectedCategory}
            >
              <div
                className="max-h-60 overflow-y-auto pr-3 custom-scrollbar"
                dir="ltr"
              >
                <div dir="rtl">
                  <FilterCheckboxList
                    items={props.availableCategories}
                    selectedItems={props.selectedCategories}
                    onToggle={props.toggleCategory}
                  />
                </div>
              </div>
            </FilterAccordion>
          </div>

          {/* Brands */}
          <div className="pb-4 border-b border-[#F0E7DE] dark:border-[#3A2921]">
            <FilterAccordion
              title="برندها"
              defaultOpen={!!hasSelectedBrand}
            >
              <div
                className="max-h-60 overflow-y-auto pr-3 custom-scrollbar"
                dir="ltr"
              >
                <div dir="rtl">
                  <FilterCheckboxList
                    items={props.availableBrands}
                    selectedItems={props.selectedBrands}
                    onToggle={props.toggleBrand}
                  />
                </div>
              </div>
            </FilterAccordion>
          </div>

          {/* Price */}
          <FilterAccordion
            title="محدوده قیمت"
            maxHeight="max-h-[500px]"
            defaultOpen={false}
          >
            <FilterPrice
              minPrice={props.minPrice}
              setMinPrice={props.setMinPrice}
              maxPrice={props.maxPrice}
              setMaxPrice={props.setMaxPrice}
              MIN_ALLOWED_PRICE={props.MIN_ALLOWED_PRICE}
              MAX_ALLOWED_PRICE={props.MAX_ALLOWED_PRICE}
            />
          </FilterAccordion>
        </div>
      </div>
    </aside>
  );
}
