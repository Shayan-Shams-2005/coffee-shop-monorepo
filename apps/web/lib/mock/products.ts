
import { OfferProduct } from "../../src/types/products";

// ساخت ۲۰ محصول برای لیست پرفروش‌ها و جدیدترین‌ها
export const bestsellersData: any[] = Array.from({ length: 20 }).map(
  (_, i) => {
    const price = 450000 + i * 20000;

    const hasDiscount = [0, 3, 4, 7, 12].includes(i);

    const discount = hasDiscount ? 15 + (i % 3) * 5 : 0;

    const oldPrice = hasDiscount
      ? Math.round(price / (1 - discount / 100))
      : undefined;

    const hasTimer = hasDiscount && [0, 7, 12].includes(i);

    const hoursLeft = hasTimer ? 12 + i * 2 : undefined;

    return {
      id: `p${i + 1}`,
      name:
        i % 2 === 0
          ? `قهوه اسپرسو ترکیب نئو ${i + 1}`
          : `قهوه دمی تک‌خاستگاه ${i + 1}`,
      description:
        "بهترین انتخاب برای شروع یک روز پرانرژی با طعمی ماندگار.",
      price,
      oldPrice,
      discount,
      hoursLeft,
      imageUrl: `/mock-coffee-${(i % 4) + 1}.webp`,
      rating: 4.5 + (i % 5) / 10,
      roastLevel: i % 3 === 0 ? "تیره" : i % 2 === 0 ? "متوسط" : "روشن",
    };
  },
);

// تولید ۲۰ محصول شگفت‌انگیز
export const specialOffersData: OfferProduct[] = Array.from(
  { length: 20 },
  (_, i) => {
    const price = 450000 + i * 30000;
    const discount = 15 + (i % 8) * 5;
    const oldPrice = Math.round(price / (1 - discount / 100));

    return {
      id: `offer-${i + 1}`,
      name: `قهوه تخصصی تک‌خاستگاه لاین ${i + 1}`,
      description:
        "بهترین انتخاب برای شروع یک روز پرانرژی با طعمی ماندگار.",
      price,
      oldPrice,
      discount,
      hoursLeft: 24 - (i % 12),
      imageUrl: `/mock-coffee-${(i % 4) + 1}.webp`,
      rating: 4.8,
      roastLevel: "متوسط",
    };
  },
);
