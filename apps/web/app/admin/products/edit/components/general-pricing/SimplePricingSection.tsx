
"use client";

import {
  Percent,
  Clock,
  Package,
  Plus,
  Minus,
  Wallet,
  Tag,
} from "lucide-react";

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

import { ProductFormData } from "../../types";

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
  isDiscountActive: boolean;
  setIsDiscountActive: (val: boolean) => void;
  discountPercent: number;
}

export function SimplePricingSection({
  formData,
  setFormData,
  isDiscountActive,
  setIsDiscountActive,
  discountPercent,
}: Props) {
  const handleSimpleNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    if (value === "") {
      setFormData((prev) => ({
        ...prev,
        [name]: 0,
      }));
      return;
    }

    const englishValue = value.replace(/[۰-۹]/g, (w) =>
      "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(w)] || w
    );

    let numValue =
      parseInt(englishValue.replace(/\D/g, ""), 10) || 0;

    if (name === "basePrice" || name === "salePrice") {
      numValue = Math.min(numValue, 1000000000000000);
    } else if (name === "stock") {
      numValue = Math.min(numValue, 1000000000);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: numValue,
    }));
  };

  const incrementStock = () => {
    setFormData((prev) => ({
      ...prev,
      stock: Math.min((Number(prev.stock) || 0) + 1, 1000000000),
    }));
  };

  const decrementStock = () => {
    setFormData((prev) => ({
      ...prev,
      stock: Math.max(0, (Number(prev.stock) || 0) - 1),
    }));
  };

  // هماهنگ با GeneralInfoSection
  const inputClasses = `
    w-full h-[52px]
    bg-[#FCF9F5] dark:bg-[#1A110D]
    border border-[#E8D5C1] dark:border-[#43291D]
    rounded-xl px-4
    text-sm font-medium
    text-[#4A3022] dark:text-[#EAE0D5]
    placeholder:text-[#B5A394] dark:placeholder:text-[#766052]
    outline-none
    transition-all duration-200
    hover:border-[#D5B18C] dark:hover:border-[#68452F]
    focus:border-[#C68E58]
    focus:ring-4 focus:ring-[#C68E58]/10
  `;

  const formatPrice = (value: number) =>
    value ? value.toLocaleString("fa-IR") : "";

  return (
    <div className="space-y-6 animate-in fade-in duration-300" dir="rtl">

      {/* Pricing Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#4A3022] dark:text-[#EAE0D5]">
            تنظیمات قیمت اصلی
          </h3>

          <p className="text-[11px] text-[#9A8879] dark:text-[#A99585] mt-1">
            قیمت فروش و تعداد موجودی محصول را تعیین کنید.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsDiscountActive(!isDiscountActive);

            if (isDiscountActive) {
              setFormData((prev) => ({
                ...prev,
                salePrice: 0,
                saleEndDate: "",
              }));
            }
          }}
          className={`
            min-h-[42px]
            flex items-center justify-center gap-2
            px-4 rounded-xl
            text-xs font-extrabold
            border transition-all duration-200
            active:scale-[0.98]
            ${
              isDiscountActive
                ? "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20"
                : "bg-white text-[#8C7A6B] border-[#E8D5C1] hover:border-[#C68E58] hover:text-[#B47C4E] dark:bg-[#211510] dark:text-[#C1A38B] dark:border-[#43291D] dark:hover:border-[#C68E58]"
            }
          `}
        >
          <Percent className="w-4 h-4" />
          {isDiscountActive ? "تخفیف فعال است" : "فعال‌سازی تخفیف"}
        </button>
      </div>

      {/* Main Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

        {/* Base Price */}
        <div>
          <label
            htmlFor="simple-base-price"
            className="flex items-center gap-2 text-xs font-extrabold text-[#4A3022] dark:text-[#EAE0D5] mb-2.5"
          >
            <Wallet className="w-4 h-4 text-[#B47C4E]" />
            قیمت اصلی
            <span className="text-[10px] font-medium text-[#9A8879]">
              (تومان)
            </span>
          </label>

          <div className="relative">
            <input
              id="simple-base-price"
              type="text"
              name="basePrice"
              dir="ltr"
              value={formatPrice(formData.basePrice)}
              onChange={handleSimpleNumberChange}
              maxLength={25}
              className={`${inputClasses} !text-left pl-16`}
              placeholder="۰"
            />

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[11px] font-bold text-[#A18D7B] pointer-events-none">
              تومان
            </span>
          </div>
        </div>

        {/* Stock */}
        <div>
          <label
            htmlFor="simple-stock"
            className="flex items-center gap-2 text-xs font-extrabold text-[#4A3022] dark:text-[#EAE0D5] mb-2.5"
          >
            <Package className="w-4 h-4 text-[#B47C4E]" />
            موجودی اولیه
          </label>

          <div className="relative">
            <input
              id="simple-stock"
              type="text"
              name="stock"
              value={formatPrice(formData.stock)}
              onChange={handleSimpleNumberChange}
              placeholder="۰"
              maxLength={15}
              className={`${inputClasses} !text-left pr-[5.5rem]`}
              dir="ltr"
            />

            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center bg-[#F7F1E9] dark:bg-[#302017] border border-[#E8D5C1] dark:border-[#43291D] rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={incrementStock}
                aria-label="افزایش موجودی"
                className="w-8 h-9 flex items-center justify-center text-[#8C7A6B] hover:text-[#B47C4E] hover:bg-[#F0E3D4] dark:hover:bg-[#493022] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>

              <div className="w-px h-5 bg-[#E8D5C1] dark:bg-[#543725]" />

              <button
                type="button"
                onClick={decrementStock}
                aria-label="کاهش موجودی"
                className="w-8 h-9 flex items-center justify-center text-[#8C7A6B] hover:text-[#B47C4E] hover:bg-[#F0E3D4] dark:hover:bg-[#493022] transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Discount Fields */}
      {isDiscountActive && (
        <div className="rounded-2xl border border-rose-200 dark:border-rose-500/20 bg-rose-50/50 dark:bg-rose-500/[0.04] p-4 sm:p-5 space-y-5 animate-in fade-in slide-in-from-top-2 duration-300">

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-500/10 flex items-center justify-center text-rose-500">
              <Tag className="w-4 h-4" />
            </div>

            <div className="flex-1">
              <h4 className="text-sm font-extrabold text-rose-700 dark:text-rose-400">
                تنظیمات تخفیف
              </h4>

              <p className="text-[10px] text-rose-500/80 dark:text-rose-400/70 mt-0.5">
                قیمت و زمان اعتبار پیشنهاد را مشخص کنید.
              </p>
            </div>

            {discountPercent > 0 && (
              <span className="px-3 py-1.5 rounded-lg bg-rose-100 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-black">
                {discountPercent.toLocaleString("fa-IR")}٪ تخفیف
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Sale Price */}
            <div>
              <label
                htmlFor="simple-sale-price"
                className="block text-xs font-extrabold text-rose-700 dark:text-rose-400 mb-2.5"
              >
                قیمت با تخفیف (تومان)
              </label>

              <input
                id="simple-sale-price"
                type="text"
                name="salePrice"
                dir="ltr"
                value={formatPrice(formData.salePrice)}
                onChange={handleSimpleNumberChange}
                maxLength={25}
                className={`
                  ${inputClasses}
                  !text-left
                  !border-rose-200 dark:!border-rose-500/20
                  !text-rose-600 dark:!text-rose-400
                  hover:!border-rose-300 dark:hover:!border-rose-500/40
                  focus:!border-rose-400
                  focus:!ring-rose-500/10
                `}
                placeholder="۰"
              />
            </div>

            {/* Discount Expiration */}
            <div>
              <label className="flex items-center gap-2 text-xs font-extrabold text-rose-700 dark:text-rose-400 mb-2.5">
                <Clock className="w-4 h-4" />
                مهلت پایان تخفیف
              </label>

              <DatePicker
                value={formData.saleEndDate || ""}
                onChange={(date) =>
                  setFormData((prev) => ({
                    ...prev,
                    saleEndDate: date
                      ? date.format("YYYY/MM/DD HH:mm:ss")
                      : "",
                  }))
                }
                calendar={persian}
                locale={persian_fa}
                className="custom-calendar"
                format="YYYY/MM/DD - HH:mm:ss"
                plugins={[
                  <TimePicker position="bottom" key="time-picker" />,
                ]}
                containerClassName="w-full"
                inputClass={`
                  ${inputClasses}
                  !text-left
                  !border-rose-200 dark:!border-rose-500/20
                  hover:!border-rose-300 dark:hover:!border-rose-500/40
                  focus:!border-rose-400
                  focus:!ring-rose-500/10
                `}
                placeholder="انتخاب تاریخ و ساعت..."
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
