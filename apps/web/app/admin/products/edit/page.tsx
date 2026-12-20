
"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import { ProductGeneralPricing } from "./components/ProductGeneralPricing";
import { ProductVariantSpecs } from "./components/ProductVariantSpecs";
import { ProductMediaSidebar } from "./components/ProductMediaSideBar";
import { EditProductHeader } from "./components/EditProductHeader";
import { useProductForm } from "./hooks/useProductForm";

function ProductEditContent() {
  const searchParams = useSearchParams();

  const editId = searchParams.get("id");
  const productId = editId ? Number(editId) : null;

  const {
    formData,
    setFormData,
    isLoading,
    isSaving,
    handleSubmit,
  } = useProductForm(productId);

  if (isLoading) {
    return (
      <div
        dir="rtl"
        className="w-full min-h-[65vh] flex flex-col items-center justify-center gap-5 text-[#4A3022] dark:text-[#EAE0D5]"
      >
        <div className="relative flex items-center justify-center">
          <div className="w-14 h-14 rounded-2xl bg-[#F5EBDD] dark:bg-[#302017] flex items-center justify-center">
            <div className="w-7 h-7 border-[3px] border-[#C68E58] border-t-transparent rounded-full animate-spin" />
          </div>
        </div>

        <div className="text-center space-y-2">
          <p className="font-black text-base">
            در حال دریافت اطلاعات محصول
          </p>
          <p className="text-xs text-[#9A8879] dark:text-[#A99585] font-medium">
            لطفاً کمی صبر کنید...
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      dir="rtl"
      className="w-full max-w-[1500px] mx-auto px-3 sm:px-5 xl:px-7 pt-6 sm:pt-8 pb-24 text-[#4A3022] dark:text-[#EAE0D5] animate-in fade-in duration-500"
    >
      <div className="space-y-7">
        <EditProductHeader
          productTitle={formData.title}
          isSaving={isSaving}
          isEditMode={!!productId}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_350px] gap-5 xl:gap-7 items-start">
          {/* Main Content */}
          <div className="min-w-0 space-y-5 xl:space-y-6">
            <ProductGeneralPricing
              formData={formData}
              setFormData={setFormData}
            />

            <ProductVariantSpecs
              formData={formData}
              setFormData={setFormData}
            />
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 space-y-5 xl:space-y-6">
            <ProductMediaSidebar
              formData={formData}
              setFormData={setFormData}
            />
          </aside>
        </div>
      </div>
    </form>
  );
}

function EditPageLoader() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#FCF9F5] dark:bg-[#1A1412]">
      <div className="w-10 h-10 border-[3px] border-[#C68E58] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function AdminProductEditPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <EditPageLoader />;
  }

  return (
    <Suspense fallback={<EditPageLoader />}>
      <ProductEditContent />
    </Suspense>
  );
}
