"use client";

import { useEffect, useRef } from "react";
import { FileText, AlignRight } from "lucide-react";
import { ProductFormData } from "../../types";

const TITLE_MAX_LENGTH = 150;
const DESC_MAX_LENGTH = 2000;

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
}

export function GeneralInfoSection({
  formData,
  setFormData,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "0px";
      textareaRef.current.style.height = `${Math.max(
        textareaRef.current.scrollHeight,
        160
      )}px`;
    }
  }, [formData.description]);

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

  return (
    <section className="bg-white dark:bg-[#211510] p-5 sm:p-7 rounded-[24px] border border-[#E8D5C1] dark:border-[#43291D] shadow-[0_4px_22px_rgba(74,48,34,0.035)] dark:shadow-none transition-colors space-y-6">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-[#EFE2D4] dark:border-[#43291D] pb-5">
        <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#F5EBDD] dark:bg-[#352219] text-[#B47C4E] dark:text-[#D5A476]">
          <FileText className="w-5 h-5" />
        </div>

        <div>
          <h2 className="font-black text-base sm:text-lg text-[#4A3022] dark:text-[#F1E5D9]">
            اطلاعات کلی محصول
          </h2>

          <p className="text-[11px] sm:text-xs text-[#9A8879] dark:text-[#A99585] mt-1">
            عنوان و توضیحات محصول را وارد کنید
          </p>
        </div>
      </div>

      <div className="space-y-5">

        {/* Product Title */}
        <div>
          <div className="flex justify-between items-center gap-3 mb-2.5">
            <label
              htmlFor="product-title"
              className="text-sm font-extrabold text-[#4A3022] dark:text-[#EAE0D5]"
            >
              عنوان محصول
            </label>

            <span
              className="text-[11px] font-bold text-[#9A8879] dark:text-[#A99585] tabular-nums"
              dir="ltr"
            >
              {(formData.title?.length || 0).toLocaleString("fa-IR")} /{" "}
              {TITLE_MAX_LENGTH.toLocaleString("fa-IR")}
            </span>
          </div>

          <input
            id="product-title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            maxLength={TITLE_MAX_LENGTH}
            placeholder="مثلاً قهوه اسپرسو ترکیبی..."
            className={inputClasses}
          />

          <p className="text-[11px] text-[#A18D7B] dark:text-[#927C6B] mt-2">
            عنوانی واضح و قابل تشخیص برای محصول انتخاب کنید.
          </p>
        </div>

        {/* Product Description */}
        <div>
          <div className="flex justify-between items-center gap-3 mb-2.5">
            <label
              htmlFor="product-description"
              className="flex items-center gap-2 text-sm font-extrabold text-[#4A3022] dark:text-[#EAE0D5]"
            >
              <AlignRight className="w-4 h-4 text-[#B47C4E]" />
              توضیحات محصول
            </label>

            <span
              className="text-[11px] font-bold text-[#9A8879] dark:text-[#A99585] tabular-nums"
              dir="ltr"
            >
              {(formData.description?.length || 0).toLocaleString("fa-IR")} /{" "}
              {DESC_MAX_LENGTH.toLocaleString("fa-IR")}
            </span>
          </div>

          <div
            dir="ltr"
            className="
              w-full min-h-[160px] max-h-[360px]
              overflow-y-auto
              bg-[#FCF9F5] dark:bg-[#1A110D]
              border border-[#E8D5C1] dark:border-[#43291D]
              rounded-xl
              hover:border-[#D5B18C] dark:hover:border-[#68452F]
              focus-within:border-[#C68E58]
              focus-within:ring-4 focus-within:ring-[#C68E58]/10
              transition-all duration-200
              custom-scrollbar
            "
          >
            <textarea
              ref={textareaRef}
              id="product-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              maxLength={DESC_MAX_LENGTH}
              dir="rtl"
              placeholder="توضیحات کامل محصول، ویژگی‌ها و اطلاعاتی که مشتری باید بداند..."
              className="
                w-full min-h-[160px]
                block bg-transparent
                p-4 sm:p-5
                text-sm leading-8
                text-[#4A3022] dark:text-[#EAE0D5]
                placeholder:text-[#B5A394] dark:placeholder:text-[#766052]
                outline-none resize-none overflow-hidden
                text-right
              "
            />
          </div>

          <p className="text-[11px] text-[#A18D7B] dark:text-[#927C6B] mt-2">
            توضیحات دقیق به مشتری کمک می‌کند انتخاب بهتری داشته باشد.
          </p>
        </div>
      </div>
    </section>
  );
}