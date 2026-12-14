
import {
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import type { ReturnRequest, ReturnRequestStatus } from "./returnRequests.types";

export const INITIAL_RETURN_REQUESTS: ReturnRequest[] = [
  {
    id: "RET-1024",
    orderId: "NEO-8475",
    customer: "نگار محمدی",
    customerAvatar: "https://randomuser.me/api/portraits/women/44.jpg",
    product: "قهوه عربیکا اتیوپی",
    quantity: 1,
    price: "۸۵۰,۰۰۰ تومان",
    time: "۱۵ دقیقه پیش",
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
    customerAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
    product: "موکاپات سه کاپ",
    quantity: 1,
    price: "۱,۲۰۰,۰۰۰ تومان",
    time: "۲ ساعت پیش",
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
    customerAvatar: "https://randomuser.me/api/portraits/women/68.jpg",
    product: "فرنچ پرس ۶۰۰ میلی‌لیتری",
    quantity: 2,
    price: "۹۶۰,۰۰۰ تومان",
    time: "دیروز",
    reason: "انصراف از خرید",
    description:
      "پس از دریافت سفارش، تصمیم گرفتم محصول را مرجوع کنم. کالا استفاده نشده و در بسته‌بندی اصلی قرار دارد.",
    images: [
      "https://images.unsplash.com/photo-1517256673644-36ad11246d21?w=600",
    ],
    status: "pending",
  },
];

export const STATUS_CONFIG: Record<
  ReturnRequestStatus,
  {
    label: string;
    icon: typeof Clock;
    className: string;
  }
> = {
  pending: {
    label: "در انتظار بررسی",
    icon: Clock,
    className:
      "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/20",
  },
  approved: {
    label: "تأیید شده",
    icon: CheckCircle2,
    className:
      "text-emerald-700 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20",
  },
  rejected: {
    label: "رد شده",
    icon: XCircle,
    className:
      "text-rose-700 bg-rose-50 border-rose-200 dark:text-rose-400 dark:bg-rose-500/10 dark:border-rose-500/20",
  },
};
