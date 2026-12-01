
import Image from "next/image";
import Link from "next/link";
import { UICategoryProduct } from "./CategoryGrid";
import { CarouselCartButton } from "../ui/CarouselCartButton";

const toFarsiNumber = (num: number | string | undefined) => {
  if (num === undefined || num === null) return "";

  const farsiDigits = [
    "۰",
    "۱",
    "۲",
    "۳",
    "۴",
    "۵",
    "۶",
    "۷",
    "۸",
    "۹",
  ];

  return num
    .toString()
    .replace(/\d/g, (x) => farsiDigits[parseInt(x)] || x);
};

export function CategoryProductCard({
  product,
}: {
  product: UICategoryProduct;
}) {
  const hasDiscount =
    product.originalPrice !== undefined &&
    product.originalPrice > product.price;

  const discount = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) /
          product.originalPrice!) *
          100
      )
    : 0;

  const cartProduct = {
    ...product,
    oldPrice: product.originalPrice,
    discount,
  };

  return (
    <div
      className="
        w-[150px] sm:w-[200px] shrink-0 flex flex-col snap-start
        bg-white dark:bg-[#231511]
        rounded-[17px] sm:rounded-[20px]
        p-2.5 sm:p-3
        shadow-[0_4px_15px_rgba(0,0,0,0.04)]
        dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)]
        border border-[#F5EFE6] dark:border-[#3c2317]
        hover:shadow-[0_12px_25px_rgba(198,142,88,0.12)]
        dark:hover:shadow-[0_15px_30px_rgba(198,142,88,0.15)]
        hover:border-[#E3C3A4] dark:hover:border-[#C68E58]
        dark:hover:bg-[#2D1B15]
        transition-all duration-300 group/card relative
      "
      dir="rtl"
    >
      {/* Special Offer Badge */}
      {hasDiscount && (
        <div
          className="
            absolute top-2.5 right-2.5 z-20
            bg-gradient-to-r from-[#D95D39] to-[#C44536]
            text-white text-[9px] sm:text-[10px]
            font-bold px-2.5 py-1
            rounded-tl-xl rounded-br-xl shadow-md
          "
        >
          فروش ویژه
        </div>
      )}

      {/* Product Image */}
      <Link
        href={`/product/${product.id}`}
        className="
          relative w-full aspect-[1/0.84] sm:aspect-square
          mb-2.5 sm:mb-3
          bg-gradient-to-br from-[#FFFDFB] to-[#FCF9F5]
          dark:from-[#D4C5B0] dark:to-[#C6B59D]
          rounded-[12px] sm:rounded-[14px]
          flex items-center justify-center
          overflow-hidden border border-[#F5EFE6]
          dark:border-transparent transition-colors
        "
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 150px, 200px"
          className="
            object-contain p-3 sm:p-3.5
            mix-blend-multiply
            group-hover/card:scale-110
            transition-transform duration-500 z-10
          "
        />
      </Link>

      {/* Product Details */}
      <div className="flex flex-col flex-1">
        <Link
          href={`/product/${product.id}`}
          className="
            text-[11px] sm:text-[14px]
            text-[#333333] dark:text-[#EAE0D5]
            font-medium leading-relaxed
            min-h-[38px] sm:h-[44px]
            mb-2 sm:mb-3
            hover:text-[#C68E58] dark:hover:text-[#FFD7BA]
            transition-colors
            line-clamp-2 overflow-hidden
          "
        >
          {product.name}
        </Link>

        {/* Price and Discount */}
        <div className="mt-auto mb-2.5 sm:mb-3 flex flex-col justify-end pt-1.5 sm:pt-2">
          <div
            className="flex items-center justify-end gap-1.5 sm:gap-2 mb-1 w-full"
            dir="rtl"
          >
            {hasDiscount && (
              <>
                <span
                  className="
                    bg-[#D95D39] text-white
                    text-[10px] sm:text-[14px]
                    font-black px-1.5 sm:px-2 py-0.5
                    rounded-full shadow-sm leading-none
                    flex items-center justify-center
                  "
                >
                  {toFarsiNumber(discount)}٪
                </span>

                <span
                  className="
                    text-[10px] sm:text-[14px]
                    text-[#A1A1A1] dark:text-[#8C7A6B]
                    line-through font-medium
                  "
                >
                  {product.originalPrice?.toLocaleString("fa-IR")}
                </span>
              </>
            )}
          </div>

          <div
            className="flex items-center justify-end gap-1 w-full"
            dir="rtl"
          >
            <span
              className="
                text-[17px] sm:text-[24px]
                font-black text-[#2C1E16] dark:text-white
                tracking-tighter
              "
            >
              {product.price.toLocaleString("fa-IR")}
            </span>

            <span
              className="
                text-[9px] sm:text-[11px]
                text-[#717171] dark:text-[#A1A1A1]
                font-bold pt-1
              "
            >
              تومان
            </span>
          </div>
        </div>

        {/* Add to Cart */}
        <CarouselCartButton product={cartProduct} />
      </div>
    </div>
  );
}
