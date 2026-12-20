
import Link from "next/link";
import {
  Save,
  ArrowRight,
  Loader2,
  Plus,
  Package,
} from "lucide-react";

interface EditProductHeaderProps {
  productTitle: string;
  isSaving?: boolean;
  isEditMode?: boolean;
}

export function EditProductHeader({
  productTitle,
  isSaving = false,
  isEditMode = true,
}: EditProductHeaderProps) {
  const buttonBaseClasses =
    "w-full sm:w-auto min-h-[46px] flex items-center justify-center gap-2 px-6 sm:px-7 rounded-xl text-sm font-extrabold transition-all duration-200";

  const buttonStateClasses = isSaving
    ? "bg-[#A87242] dark:bg-[#633E29] cursor-not-allowed opacity-75 text-white"
    : "bg-[#C68E58] hover:bg-[#AE7748] dark:bg-[#94613F] dark:hover:bg-[#AD7952] text-white shadow-[0_5px_16px_rgba(174,119,72,0.22)] hover:shadow-[0_7px_20px_rgba(174,119,72,0.30)] active:scale-[0.98]";

  return (
    <div className="sticky top-3 z-30">
      <div className="relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/95 dark:bg-[#211510]/95 backdrop-blur-xl p-4 sm:px-5 sm:py-4 rounded-[22px] border border-[#E8D5C1] dark:border-[#43291D] shadow-[0_5px_24px_rgba(74,48,34,0.06)] dark:shadow-[0_5px_24px_rgba(0,0,0,0.15)]">
        <div className="absolute top-0 right-0 w-1 h-full bg-[#C68E58]" />

        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/admin/products"
            aria-label="بازگشت به لیست محصولات"
            className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl bg-[#FAF5EE] dark:bg-[#302017] border border-[#E8D5C1] dark:border-[#4A2E20] text-[#8C7A6B] dark:text-[#C6A68D] hover:text-[#C68E58] hover:border-[#C68E58] hover:bg-[#F5EBDD] dark:hover:bg-[#3B261B] transition-all"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="w-11 h-11 shrink-0 hidden sm:flex items-center justify-center rounded-xl bg-[#F5EBDD] dark:bg-[#352219] text-[#B47C4E] dark:text-[#D5A476]">
            {isEditMode ? (
              <Package className="w-5 h-5" />
            ) : (
              <Plus className="w-5 h-5" />
            )}
          </div>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-black text-[#4A3022] dark:text-[#F1E5D9]">
              {isEditMode ? "ویرایش محصول" : "افزودن محصول"}
            </h1>

            <p className="text-[11px] sm:text-xs font-medium text-[#9A8879] dark:text-[#A99585] mt-1 truncate max-w-[220px] sm:max-w-[400px]">
              {isEditMode && productTitle
                ? productTitle
                : isEditMode
                  ? "اطلاعات و مشخصات محصول را ویرایش کنید"
                  : "اطلاعات محصول جدید را وارد کنید"}
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className={`${buttonBaseClasses} ${buttonStateClasses}`}
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              در حال ذخیره...
            </>
          ) : isEditMode ? (
            <>
              <Save className="w-4 h-4" />
              ذخیره تغییرات
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              افزودن محصول
            </>
          )}
        </button>
      </div>
    </div>
  );
}
