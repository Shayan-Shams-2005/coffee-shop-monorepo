
"use client";

import { ImageSection } from "./sidebar/ImageSection";
import { CategoryBrandSection } from "./sidebar/CategoryBrandSection";

import { ProductFormData } from "../types";

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
}

export function ProductMediaSidebar({
  formData,
  setFormData,
}: Props) {
  return (
    <div className="space-y-5 xl:space-y-6">
      <ImageSection
        formData={formData}
        setFormData={setFormData}
      />

      <CategoryBrandSection
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  );
}
