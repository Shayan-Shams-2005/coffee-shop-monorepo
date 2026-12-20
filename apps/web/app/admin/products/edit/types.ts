
export interface ProductOption {
  id: string;
  name: string;
}

export interface OptionGroup {
  id: string;
  name: string;
  options: ProductOption[];
}

export interface VariantSelection {
  groupId: string;
  optionId: string;
}

export interface ProductVariant {
  id: string;

  // ترکیب انتخاب‌ها
  combo: string;
  selections: VariantSelection[];

  // اطلاعات فروش
  price: number;
  newPrice: number;
  stock: number;
  sku: string;

  // تخفیف مستقل برای هر ترکیب
  hasOffer: boolean;
  offerEndDate?: string;

  // امکان غیرفعال‌کردن ترکیب
  isActive: boolean;
}

export interface ProductSpec {
  key: string;
  value: string;
}

export interface ProductFormData {
  title: string;
  description: string;
  category: string;
  brand: string;

  basePrice: number;
  salePrice: number;
  stock: number;

  hasInfiniteSale: boolean;
  hasTimerSale: boolean;
  saleEndDate: string;

  mainImage: string;
  galleryFiles: string[];

  optionGroups: OptionGroup[];
  variants: ProductVariant[];
  specs: ProductSpec[];
}
