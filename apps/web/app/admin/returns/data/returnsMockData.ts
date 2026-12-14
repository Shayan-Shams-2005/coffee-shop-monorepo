
import type { ReturnRequest, ReturnStats } from "../types";

export const INITIAL_RETURN_REQUESTS: ReturnRequest[] = [
  {
    id: "RET-1024",
    orderId: "NEO-8475",
    customer: "نگار محمدی",
    product: "قهوه عربیکا اتیوپی",
    quantity: 1,
    price: "۸۵۰,۰۰۰ تومان",
    time: "۱۵ دقیقه پیش",
    createdAt: "2026-12-14T10:45:00",
    reason: "عدم تطابق محصول با توضیحات",
    description:
      "محصول دریافت‌شده با توضیحات درج‌شده در سایت مطابقت ندارد. لطفاً درخواست مرجوعی را بررسی کنید.",
    images: [
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600",
    ],
    status: "pending",
  },
  {
    id: "RET-1023",
    orderId: "NEO-8473",
    customer: "امیر حسینی",
    product: "موکاپات سه کاپ",
    quantity: 1,
    price: "۱,۲۰۰,۰۰۰ تومان",
    time: "۲ ساعت پیش",
    createdAt: "2026-12-14T09:00:00",
    reason: "آسیب‌دیدگی محصول",
    description:
      "بسته‌بندی محصول هنگام تحویل آسیب دیده بود و بدنه موکاپات نیز دچار فرورفتگی شده است.",
    images: [
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600",
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=600",
    ],
    status: "pending",
  },
  {
    id: "RET-1022",
    orderId: "NEO-8471",
    customer: "سارا احمدی",
    product: "فرنچ پرس ۶۰۰ میلی‌لیتری",
    quantity: 2,
    price: "۹۶۰,۰۰۰ تومان",
    time: "دیروز",
    createdAt: "2026-12-13T14:30:00",
    reason: "انصراف از خرید",
    description:
      "پس از دریافت سفارش، تصمیم گرفتم محصول را مرجوع کنم. کالا استفاده نشده و در بسته‌بندی اصلی قرار دارد.",
    images: [
      "https://images.unsplash.com/photo-1517256673644-36ad11246d21?w=600",
    ],
    status: "pending",
  },
  {
    id: "RET-1021",
    orderId: "NEO-8468",
    customer: "علی رضایی",
    product: "آسیاب قهوه دستی",
    quantity: 1,
    price: "۱,۷۵۰,۰۰۰ تومان",
    time: "۲ روز پیش",
    createdAt: "2026-12-12T12:00:00",
    reason: "خرابی محصول",
    description:
      "آسیاب پس از باز کردن بسته‌بندی به درستی کار نمی‌کند.",
    status: "approved",
    adminMessage:
      "درخواست شما پس از بررسی تأیید شد. لطفاً محصول را طبق راهنمای مرجوعی ارسال کنید.",
  },
  {
    id: "RET-1020",
    orderId: "NEO-8462",
    customer: "مریم کریمی",
    product: "قهوه‌ساز فرنچ پرس",
    quantity: 1,
    price: "۷۲۰,۰۰۰ تومان",
    time: "۳ روز پیش",
    createdAt: "2026-12-11T11:00:00",
    reason: "انصراف از خرید",
    description:
      "درخواست مرجوعی به دلیل تغییر نظر درباره خرید ثبت شده است.",
    status: "rejected",
    adminMessage:
      "با توجه به استفاده از محصول و باز شدن بسته‌بندی، امکان پذیرش درخواست مرجوعی وجود ندارد.",
  },
  {
    id: "RET-1019",
    orderId: "NEO-8459",
    customer: "رضا مرادی",
    product: "قهوه اسپرسو ترکیبی",
    quantity: 2,
    price: "۶۸۰,۰۰۰ تومان",
    time: "۴ روز پیش",
    createdAt: "2026-12-10T16:20:00",
    reason: "عدم رضایت از محصول",
    description:
      "طعم محصول با انتظارات من مطابقت نداشت.",
    status: "approved",
    adminMessage:
      "درخواست شما تأیید شد. هماهنگی‌های لازم برای بازگشت کالا انجام می‌شود.",
  },
];

export const getReturnStats = (
  requests: ReturnRequest[]
): ReturnStats => ({
  total: requests.length,
  pending: requests.filter((item) => item.status === "pending").length,
  approved: requests.filter((item) => item.status === "approved").length,
  rejected: requests.filter((item) => item.status === "rejected").length,
});
