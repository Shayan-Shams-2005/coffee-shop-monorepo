
import { AuthApi } from "../../login/api";

// انتخاب خودکار آدرس API بر اساس محیط اجرا
const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? "http://localhost:5103"
    : "https://api.neocoffeelab.ir"
).replace(/\/+$/, "");

// درخواست همراه با احراز هویت
const fetchWithAuth = async (
  url: string,
  options: RequestInit = {}
) => {
  const sendRequest = async () => {
    const headers = new Headers(options.headers);

    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    }

    return fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  };

  let res = await sendRequest();

  if (res.status === 401) {
    try {
      await AuthApi.refreshToken();
      res = await sendRequest();
    } catch (error) {
      throw new Error("SESSION_EXPIRED");
    }
  }

  return res;
};

export interface AdminSearchProductsParams {
  search?: string;
  categoryId?: number;
  brandId?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: string;
  page?: number;
  pageSize?: number;
}

export const ProductApi = {
  // تبدیل مسیر تصاویر به آدرس قابل استفاده در مرورگر
  getImageUrl: (url: string | null | undefined): string => {
    if (!url) return "";

    // آدرس‌های موقت Blob و Base64
    if (/^(data:image|blob:)/i.test(url)) return url;

    // آدرس‌های کامل اینترنتی
    if (/^https?:\/\//i.test(url)) return url;

    // تبدیل بک‌اسلش به اسلش
    let cleaned = url.replace(/\\/g, "/");

    // حذف پیشوند file://
    cleaned = cleaned.replace(/^file:\/+/i, "");

    // حذف درایو ویندوز مانند C:
    cleaned = cleaned.replace(/^[a-zA-Z]:\//, "/");

    // استخراج مسیر پوشه‌های آپلود
    const match = cleaned.match(
      /(?:^|\/)(Categories|Brands|Products|uploads|images)\/.+/i
    );

    if (match) {
      cleaned = match[0].startsWith("/")
        ? match[0]
        : `/${match[0]}`;
    } else {
      // در صورت نبود مسیر معتبر، فقط نام فایل
      const parts = cleaned.split("/");
      cleaned = `/${parts[parts.length - 1]}`;
    }

    return `${API_BASE_URL}${cleaned}`;
  },

  getAll: async () => {
    const res = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/GetAll`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    return res.json();
  },

  getById: async (id: number) => {
    const res = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/GetById/${id}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch product details");
    }

    return res.json();
  },

  search: async (params: AdminSearchProductsParams) => {
    const query = new URLSearchParams();

    if (params.search) query.append("Search", params.search);
    if (params.categoryId) query.append("CategoryId", params.categoryId.toString());
    if (params.brandId) query.append("BrandId", params.brandId.toString());
    if (params.minPrice !== undefined) query.append("MinPrice", params.minPrice.toString());
    if (params.maxPrice !== undefined) query.append("MaxPrice", params.maxPrice.toString());
    if (params.sortBy) query.append("SortBy", params.sortBy);
    if (params.sortOrder) query.append("SortOrder", params.sortOrder);
    if (params.page) query.append("Page", params.page.toString());
    if (params.pageSize) query.append("PageSize", params.pageSize.toString());

    const url = `${API_BASE_URL}/api/Product/Search/search?${query.toString()}`;

    const res = await fetchWithAuth(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products via search");
    }

    return res.json();
  },

  delete: async (id: number) => {
    const res = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/Delete/${id}`,
      { method: "DELETE" }
    );

    if (!res.ok) {
      throw new Error("Failed to delete product");
    }

    return true;
  },
};

export const CategoryApi = {
  getAll: async () => {
    const res = await fetchWithAuth(
      `${API_BASE_URL}/api/Category/GetAll`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }

    return res.json();
  },
};

export const BrandApi = {
  getAll: async () => {
    const res = await fetchWithAuth(
      `${API_BASE_URL}/api/Brand/GetAll`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch brands");
    }

    return res.json();
  },
};
