
"use client";

import { useState, useEffect } from "react";
import { Package, Layers3 } from "lucide-react";

import { ProductFormData } from "../types";
import { GeneralInfoSection } from "./general-pricing/GeneralInfoSection";
import { SimplePricingSection } from "./general-pricing/SimplePricingSection";
import { VariantPricingSection } from "./general-pricing/VariantPricingSection";

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
}

export function ProductGeneralPricing({
  formData,
  setFormData,
}: Props) {
  const [pricingType, setPricingType] = useState<"simple" | "variant">(
    formData.optionGroups && formData.optionGroups.length > 0
      ? "variant"
      : "simple"
  );

  const [isDiscountActive, setIsDiscountActive] = useState(false);

  useEffect(() => {
    if (
      formData.salePrice > 0 &&
      formData.salePrice < formData.basePrice
    ) {
      setIsDiscountActive(true);
    }
  }, [formData.salePrice, formData.basePrice]);

  const discountPercent =
    isDiscountActive &&
    formData.basePrice > 0 &&
    formData.salePrice > 0 &&
    formData.salePrice <= formData.basePrice
      ? Math.round(
          ((formData.basePrice - formData.salePrice) /
            formData.basePrice) *
            100
        )
      : 0;

  const handleTypeSwitch = (type: "simple" | "variant") => {
    if (
      type === "simple" &&
      formData.optionGroups &&
      formData.optionGroups.length > 0
    ) {
      if (
        window.confirm(
          "تغییر به محصول ساده باعث حذف تمامی تنوع‌های ایجاد شده می‌شود. آیا مطمئن هستید؟"
        )
      ) {
        setFormData((prev) => ({
          ...prev,
          optionGroups: [],
        }));

        setPricingType("simple");
      }
    } else {
      setPricingType(type);
    }
  };

  const tabBaseClasses =
    "group relative min-h-[52px] flex items-center justify-center gap-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C68E58]/20";

  const activeTabClasses =
    "bg-gradient-to-br from-[#FFFCF7] via-[#FFF8EF] to-[#F4E5D2] dark:from-[#493022] dark:via-[#3D281D] dark:to-[#302016] text-[#805536] dark:text-[#F0C99F] border-[#DCC2A4] dark:border-[#795238] shadow-[0_3px_12px_rgba(117,78,48,0.12)] dark:shadow-[0_3px_12px_rgba(0,0,0,0.2)] -translate-y-[1px]";

  const inactiveTabClasses =
    "bg-transparent border-transparent text-[#9A8878] dark:text-[#A99585] hover:bg-[#FFFCF7] hover:border-[#E5D1B8] hover:text-[#94633D] hover:shadow-[0_3px_10px_rgba(117,78,48,0.07)] hover:-translate-y-[1px] dark:hover:bg-[#302017] dark:hover:border-[#543725] dark:hover:text-[#E4B68D]";

  return (
    <div className="space-y-5">
      {/* General Information */}
      <GeneralInfoSection
        formData={formData}
        setFormData={setFormData}
      />

      {/* Pricing Card */}
      <section className="bg-white dark:bg-[#211510] rounded-[24px] border border-[#E8D5C1] dark:border-[#43291D] shadow-[0_4px_22px_rgba(74,48,34,0.035)] dark:shadow-none overflow-hidden transition-colors duration-300">
        <div className="p-5 sm:p-7">
          {/* Section Header */}
          <div className="flex flex-col gap-5 border-b border-[#E9D9C7] dark:border-[#43291D] pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#F8EBDD] to-[#EBD7C0] dark:from-[#402A1D] dark:to-[#302016] border border-[#E8D5C1] dark:border-[#543725] text-[#A87242] dark:text-[#D5A476] shadow-sm">
                <Package className="w-5 h-5" />
              </div>

              <div>
                <h2 className="font-black text-base sm:text-lg text-[#4A3022] dark:text-[#F1E5D9]">
                  قیمت‌گذاری و موجودی
                </h2>

                <p className="text-[11px] sm:text-xs text-[#9A8879] dark:text-[#A99585] mt-1">
                  قیمت و نحوه مدیریت تنوع محصول را مشخص کنید
                </p>
              </div>
            </div>

            {/* Pricing Type Selector */}
            <div className="grid grid-cols-2 gap-2 bg-gradient-to-br from-[#F5EBDD] to-[#EFE2D2] dark:from-[#1D130E] dark:to-[#241811] p-1.5 rounded-2xl border border-[#E8D8C5] dark:border-[#38251A] shadow-inner transition-colors duration-300">
              {/* Simple Product Tab */}
              <button
                type="button"
                onClick={() => handleTypeSwitch("simple")}
                aria-pressed={pricingType === "simple"}
                className={`${tabBaseClasses} ${
                  pricingType === "simple"
                    ? activeTabClasses
                    : inactiveTabClasses
                }`}
              >
                <Package
                  className={`w-[18px] h-[18px] shrink-0 transition-all duration-300 ${
                    pricingType === "simple"
                      ? "text-[#A87242] dark:text-[#E4B68D] scale-110"
                      : "text-[#B5A18D] dark:text-[#8D7461] group-hover:text-[#A87242] dark:group-hover:text-[#E4B68D] group-hover:scale-110"
                  }`}
                />

                <span className="transition-colors duration-300">
                  محصول ساده
                </span>
              </button>

              {/* Variant Product Tab */}
              <button
                type="button"
                onClick={() => handleTypeSwitch("variant")}
                aria-pressed={pricingType === "variant"}
                className={`${tabBaseClasses} ${
                  pricingType === "variant"
                    ? activeTabClasses
                    : inactiveTabClasses
                }`}
              >
                <Layers3
                  className={`w-[18px] h-[18px] shrink-0 transition-all duration-300 ${
                    pricingType === "variant"
                      ? "text-[#A87242] dark:text-[#E4B68D] scale-110"
                      : "text-[#B5A18D] dark:text-[#8D7461] group-hover:text-[#A87242] dark:group-hover:text-[#E4B68D] group-hover:scale-110"
                  }`}
                />

                <span className="transition-colors duration-300">
                  محصول متغیر
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Content */}
          <div className="pt-6">
            {pricingType === "simple" ? (
              <SimplePricingSection
                formData={formData}
                setFormData={setFormData}
                isDiscountActive={isDiscountActive}
                setIsDiscountActive={setIsDiscountActive}
                discountPercent={discountPercent}
              />
            ) : (
            <VariantPricingSection
            formData={formData}
            setFormData={setFormData}
          />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
