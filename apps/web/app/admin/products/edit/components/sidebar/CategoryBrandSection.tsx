"use client";

import { useState, useEffect } from "react";
import {
  Tags,
  Layers3,
  Tag,
  ChevronDown,
  Loader2,
} from "lucide-react";

import { ProductFormData } from "../../types";
import { CategoryApi, BrandApi } from "../../../api";

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
}

export function CategoryBrandSection({
  formData,
  setFormData,
}: Props) {
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchSelectOptions = async () => {
      try {
        setIsLoading(true);

        const [catData, brandData] = await Promise.all([
          CategoryApi.getAll().catch(() => ({ items: [] })),
          BrandApi.getAll().catch(() => ({ items: [] })),
        ]);

        const safeCats = Array.isArray(catData)
          ? catData
          : Array.isArray(catData?.items)
            ? catData.items
            : Array.isArray(catData?.data)
              ? catData.data
              : [];

        const safeBrands = Array.isArray(brandData)
          ? brandData
          : Array.isArray(brandData?.items)
            ? brandData.items
            : Array.isArray(brandData?.data)
              ? brandData.data
              : [];

        if (isMounted) {
          setCategories(safeCats);
          setBrands(safeBrands);
        }
      } catch (error) {
        console.error("Failed to load options", error);

        if (isMounted) {
          setCategories([]);
          setBrands([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchSelectOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCategoryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      category: value,
    }));
  };

  const handleBrandChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value;

    setFormData((prev) => ({
      ...prev,
      brand: value,
    }));
  };

  const selectClassName =
    "w-full appearance-none rounded-xl border border-[#E3C3A4]/60 bg-[#FCF9F5] px-4 py-3.5 pl-11 text-right text-sm font-medium text-[#4A3022] outline-none transition-all hover:border-[#C68E58]/70 focus:border-[#C68E58] focus:ring-4 focus:ring-[#C68E58]/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#3c2317] dark:bg-[#231511] dark:text-[#EAE0D5] dark:hover:border-[#C68E58]/70 dark:focus:border-[#C68E58]";

  return (
    <section
      className="rounded-[1.75rem] border border-[#E3C3A4]/60 bg-white p-5 shadow-[0_4px_20px_rgba(198,142,88,0.04)] transition-colors dark:border-[#3c2317] dark:bg-[#221510] sm:p-6"
      dir="rtl"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between border-b border-[#E3C3A4]/50 pb-5 dark:border-[#3c2317]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C68E58]/10 text-[#B47B48] dark:text-[#D6A16E]">
            <Tags className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[#4A3022] dark:text-[#EAE0D5]">
              دسته‌بندی و برند
            </h2>

            <p className="mt-1 text-[11px] text-[#9A8878] dark:text-[#A18B7B]">
              تعیین گروه و برند مرتبط با محصول
            </p>
          </div>
        </div>

        {!isLoading && (
          <div className="rounded-xl border border-[#E3C3A4]/50 bg-[#FCF9F5] px-3 py-2 text-[10px] font-bold text-[#8C7A6B] dark:border-[#3c2317] dark:bg-[#231511] dark:text-[#B9A18F]">
            {(categories.length + brands.length).toLocaleString("fa-IR")} گزینه
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#E3C3A4]/60 bg-[#FCF9F5] dark:border-[#3c2317] dark:bg-[#231511]">
          <Loader2 className="h-6 w-6 animate-spin text-[#C68E58]" />

          <span className="text-xs font-medium text-[#9A8878] dark:text-[#A18B7B]">
            در حال دریافت دسته‌بندی‌ها و برندها...
          </span>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Category */}
          <div>
            <label
              htmlFor="product-category"
              className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#4A3022] dark:text-[#EAE0D5]"
            >
              <Layers3 className="h-4 w-4 text-[#B47B48] dark:text-[#D6A16E]" />
              دسته‌بندی محصول
            </label>

            <div className="group relative">
              <select
                id="product-category"
                value={formData.category}
                onChange={handleCategoryChange}
                className={selectClassName}
              >
                <option value="">انتخاب دسته‌بندی...</option>

                {categories.map((c) => {
                  const id = c.categoryId ?? c.id;

                  return (
                    <option
                      key={id}
                      value={id?.toString() || ""}
                    >
                      {c.categoryName || c.name}
                    </option>
                  );
                })}
              </select>

              <ChevronDown className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A8878] transition-colors group-focus-within:text-[#C68E58]" />
            </div>

            <p className="mt-2 text-[10px] text-[#A18B7B] dark:text-[#806C5E]">
              دسته‌بندی مشخص می‌کند محصول در کدام بخش فروشگاه نمایش داده شود.
            </p>
          </div>

          {/* Brand */}
          <div>
            <label
              htmlFor="product-brand"
              className="mb-2.5 flex items-center gap-2 text-sm font-bold text-[#4A3022] dark:text-[#EAE0D5]"
            >
              <Tag className="h-4 w-4 text-[#B47B48] dark:text-[#D6A16E]" />

              برند محصول

              <span className="mr-1 rounded-md bg-[#C68E58]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#A87547] dark:text-[#D6A16E]">
                اختیاری
              </span>
            </label>

            <div className="group relative">
              <select
                id="product-brand"
                value={formData.brand}
                onChange={handleBrandChange}
                className={selectClassName}
              >
                <option value="">انتخاب برند... (اختیاری)</option>

                {brands.map((b) => {
                  const id = b.brandId ?? b.id;

                  return (
                    <option
                      key={id}
                      value={id?.toString() || ""}
                    >
                      {b.brandName || b.name}
                    </option>
                  );
                })}
              </select>

              <ChevronDown className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A8878] transition-colors group-focus-within:text-[#C68E58]" />
            </div>

            <p className="mt-2 text-[10px] text-[#A18B7B] dark:text-[#806C5E]">
              در صورت داشتن برند مشخص، آن را برای محصول انتخاب کنید.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}