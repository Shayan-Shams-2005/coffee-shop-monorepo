
import { AuthApi } from "../../login/api";

// انتخاب آدرس API بر اساس محیط اجرا
const API_BASE_URL = (
  process.env.NODE_ENV === "development"
    ? "http://localhost:5103"
    : "https://api.neocoffeelab.ir"
).replace(/\/+$/, "");

// ==========================================
// درخواست‌های احراز هویت‌شده
// ==========================================

const fetchWithAuth = async (
  url: string,
  options: RequestInit = {}
): Promise<Response> => {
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

  let response = await sendRequest();

  if (response.status === 401) {
    try {
      await AuthApi.refreshToken();
      response = await sendRequest();
    } catch {
      throw new Error("SESSION_EXPIRED");
    }
  }

  return response;
};

// ==========================================
// پارامترهای جستجوی محصولات
// ==========================================

export interface AdminSearchProductsParams {
  [key: string]: string | number | boolean | null | undefined;
}

// ==========================================
// Product API
// ==========================================

export const ProductApi = {
  // تبدیل مسیر تصویر به آدرس قابل‌دسترسی
  getImageUrl(imageUrl?: string | null): string {
    if (!imageUrl) return "";

    const url = imageUrl.trim();

    if (!url) return "";

    // آدرس‌های کامل و داده‌های تصویری را تغییر نده
    if (
      url.startsWith("data:") ||
      url.startsWith("blob:")
    ) {
      return url;
    }

    if (/^https?:\/\//i.test(url)) {
      return url;
    }

    // اصلاح مسیرهای ذخیره‌شده در ویندوز
    let cleaned = url.replace(/\\/g, "/");

    cleaned = cleaned.replace(/^file:\/+/i, "");
    cleaned = cleaned.replace(/^[a-zA-Z]:\//, "/");

    // استخراج مسیر معتبر تصاویر
    const match = cleaned.match(
      /(?:^|\/)(Categories|Brands|Products|uploads|images)\/.+/i
    );

    if (match) {
      cleaned = match[0].replace(/^\/+/, "");
    } else {
      // در صورت پیدا نشدن پوشه، فقط نام فایل استفاده شود
      cleaned = cleaned.split("/").pop() || "";
    }

    if (!cleaned) return "";

    return `${API_BASE_URL}/${cleaned.replace(/^\/+/, "")}`;
  },

  // دریافت تمام محصولات
  async getAll() {
    const response = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/GetAll`
    );

    if (!response.ok) {
      throw new Error("دریافت محصولات با خطا مواجه شد.");
    }

    return response.json();
  },

  // دریافت محصول بر اساس شناسه
  async getById(id: number | string) {
    const response = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/GetById/${id}`
    );

    if (!response.ok) {
      throw new Error("دریافت اطلاعات محصول با خطا مواجه شد.");
    }

    return response.json();
  },

  // جستجو و فیلتر محصولات
  async search(params: AdminSearchProductsParams) {
    const queryParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.set(key, String(value));
      }
    });

    const response = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/Search/search?${queryParams.toString()}`
    );

    if (!response.ok) {
      throw new Error("جستجوی محصولات با خطا مواجه شد.");
    }

    return response.json();
  },

  // حذف محصول
  async delete(id: number | string) {
    const response = await fetchWithAuth(
      `${API_BASE_URL}/api/Product/Delete/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      throw new Error("حذف محصول با خطا مواجه شد.");
    }

    return response.json();
  },
};

// ==========================================
// Category API
// ==========================================

export const CategoryApi = {
  async getAll() {
    const response = await fetchWithAuth(
      `${API_BASE_URL}/api/Category/GetAll`
    );

    if (!response.ok) {
      throw new Error("دریافت دسته‌بندی‌ها با خطا مواجه شد.");
    }

    return response.json();
  },
};

// ==========================================
// Brand API
// ==========================================

export const BrandApi = {
  async getAll() {
    const response = await fetchWithAuth(
      `${API_BASE_URL}/api/Brand/GetAll`
    );

    if (!response.ok) {
      throw new Error("دریافت برندها با خطا مواجه شد.");
    }

    return response.json();
  },
};
