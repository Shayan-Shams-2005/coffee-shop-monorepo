"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

// ایمپورت دیتاها
import { bestsellersData } from "../../../lib/mock/products";
import { categories } from "../../../lib/mock/categories";

// ایمپورت کامپوننت کارت
import { BestsellerRankedCard } from "../../../components/product/BestSellersRankedCard";

// ==========================================
// SUB-COMPONENTS
// ==========================================

interface BestsellersHeaderProps {
  timeframe: "7" | "30";
  setTimeframe: (val: "7" | "30") => void;
  activeCategory: string;
  setActiveCategory: (val: string) => void;
}

function BestsellersHeader({
  timeframe,
  setTimeframe,
  activeCategory,
  setActiveCategory,
}: BestsellersHeaderProps) {
  return (
    <div className="mb-8 border-b border-[#F0EBE1] bg-[#FCF9F5] pt-6 pb-4 transition-colors duration-300 dark:border-[#3c2317] dark:bg-[#1A1412]">
      <div className="container mx-auto max-w-[1400px] px-4 md:px-8 lg:px-12">
        {/* مسیر راهنما */}
        <nav className="mb-5 flex items-center gap-1.5 pt-2 text-xs font-bold text-[#8C7A6B] transition-colors dark:text-[#ba8d71]">
          <Link
            href="/"
            className="transition-colors hover:text-[#D4A373] dark:hover:text-[#C68E58]"
          >
            خانه
          </Link>

          <ChevronLeft className="h-3 w-3 text-[#D1C8B8] dark:text-[#6A5A4F]" />

          <Link
            href="/products"
            className="transition-colors hover:text-[#D4A373] dark:hover:text-[#C68E58]"
          >
            تمام محصولات
          </Link>

          <ChevronLeft className="h-3 w-3 text-[#D1C8B8] dark:text-[#6A5A4F]" />

          <span className="text-[#D4A373] dark:text-[#C68E58]">
            پرفروش‌ترین‌ها
          </span>
        </nav>

        {/* عنوان و انتخاب بازه زمانی */}
        <div className="mb-6 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-black tracking-tight text-[#2C1E16] transition-colors md:text-3xl dark:text-white">
                پرفروش‌ترین‌های نئو کافه
              </h1>

              <p className="mt-1 mr-1 text-sm font-medium text-[#8C7A6B] transition-colors dark:text-[#ba8d71]">
                محبوب‌ترین محصولات به انتخاب قهوه‌نوشان
              </p>
            </div>
          </div>

          {/* کنترل بازه زمانی */}
          <div className="flex w-full items-center self-start rounded-[20px] border border-[#F0EBE1] bg-white p-1.5 shadow-sm transition-colors md:w-auto md:self-auto dark:border-[#3A221C] dark:bg-transparent dark:shadow-none">
            <button
              type="button"
              onClick={() => setTimeframe("7")}
              className={`flex-1 rounded-xl px-6 py-2.5 text-sm font-black transition-all duration-300 md:flex-none ${
                timeframe === "7"
                  ? "bg-[#FFF9F2] text-[#D4A373] shadow-sm dark:bg-[#6A422D] dark:text-[#F3E8E0] dark:shadow-none"
                  : "bg-transparent text-[#8C7A6B] hover:text-[#5A4A42] dark:text-[#6A5A4F] dark:hover:text-[#F3E8E0]"
              }`}
            >
              ۷ روز گذشته
            </button>

            <button
              type="button"
              onClick={() => setTimeframe("30")}
              className={`flex-1 rounded-xl px-6 py-2.5 text-sm font-black transition-all duration-300 md:flex-none ${
                timeframe === "30"
                  ? "bg-[#FFF9F2] text-[#D4A373] shadow-sm dark:bg-[#6A422D] dark:text-[#F3E8E0] dark:shadow-none"
                  : "bg-transparent text-[#8C7A6B] hover:text-[#5A4A42] dark:text-[#6A5A4F] dark:hover:text-[#F3E8E0]"
              }`}
            >
              ۳۰ روز گذشته
            </button>
          </div>
        </div>

        {/* دسته‌بندی‌ها */}
        <div className="flex flex-wrap items-center gap-3 pt-1 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 rounded-xl border-2 px-5 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "border-[#D4A373] bg-[#D4A373] text-white shadow-md dark:border-[#6A422D] dark:bg-[#6A422D] dark:text-[#F3E8E0] dark:shadow-none"
                  : "border-[#F0EBE1] bg-white text-[#5A4A42] hover:border-[#D4A373] hover:text-[#D4A373] dark:border-[#3A221C] dark:bg-transparent dark:text-[#8C7A6B] dark:hover:border-[#6A422D] dark:hover:text-[#F3E8E0]"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function BestsellersPage() {
  const [timeframe, setTimeframe] = useState<"7" | "30">("7");
  const [activeCategory, setActiveCategory] = useState("all");

  const displayedProducts = useMemo(() => {
    const products =
      timeframe === "30"
        ? bestsellersData
        : bestsellersData.slice(0, 12);

    // فیلتر دسته‌بندی
    // توجه: دیتای فعلی دسته‌بندی واقعی ندارد؛ بنابراین این بخش فعلاً
    // محصولات را به‌صورت تصادفی انتخاب می‌کند.
    if (activeCategory !== "all") {
      return [...products]
        .sort(() => 0.5 - Math.random())
        .slice(0, 8);
    }

    return products;
  }, [timeframe, activeCategory]);

  return (
    <div className="min-h-screen bg-[#FCF9F5] pb-16 transition-colors duration-300 dir-rtl dark:bg-[#1A1412]">
      {/* هدر */}
      <BestsellersHeader
        timeframe={timeframe}
        setTimeframe={setTimeframe}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      {/* گرید محصولات */}
      <div className="w-full px-4 md:px-6 lg:px-8 xl:px-12">
        <div className="container mx-auto max-w-[1400px]">
          <div className="overflow-hidden rounded-[32px] border border-[#F0EBE1] bg-white shadow-[0_15px_40px_rgba(92,64,51,0.06)] transition-colors duration-300 dark:border-[#3c2317] dark:bg-[#1A110F] dark:shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-6">
              {displayedProducts.map((product, index) => (
                <BestsellerRankedCard
                  key={`${timeframe}-${activeCategory}-${product.id}`}
                  product={product}
                  rank={index + 1}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
