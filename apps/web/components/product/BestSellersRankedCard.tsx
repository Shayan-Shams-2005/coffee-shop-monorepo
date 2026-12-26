
"use client";

import Image from "next/image";
import Link from "next/link";
import { Trophy, Star } from "lucide-react";

import { CountdownTimer } from "../ui/CountDownTimer";
import { useCartStore } from "../../src/store/useCartStore";

const toFarsiNumber = (num: number | string) => {
  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  return num
    .toString()
    .replace(/\d/g, (x) => farsiDigits[parseInt(x, 10)] || x);
};

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-[#F59E0B] text-white";
    case 2:
      return "bg-[#9CA3AF] text-white";
    case 3:
      return "bg-[#D5A777] text-white";
    default:
      return "bg-[#1876D2] text-white";
  }
};

interface BestsellerRankedCardProps {
  product: any;
  rank: number;
  index: number;
}

export function BestsellerRankedCard({
  product,
  rank,
  index,
}: BestsellerRankedCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const folderNumber = (index % 5) + 1;
  const imagePath = `/p${folderNumber}/1.jpg`;
  const hasDiscount = product.discount > 0;

  return (
    <div className="relative group flex flex-col border-b border-l border-[#F5EFE6] bg-white p-4 transition-all duration-300 hover:z-20 hover:shadow-[0_0_24px_rgba(0,0,0,0.12)] dark:border-[#3c2317] dark:bg-[#1A110F] dark:hover:shadow-[0_0_30px_rgba(0,0,0,0.4)] sm:p-5">
      {/* نشان رتبه */}
      <div
        className={`absolute right-4 top-0 z-30 flex w-8 flex-col items-center justify-center rounded-b-xl pb-1 pt-1.5 text-[15px] font-black shadow-sm ${
          rank === 1 ? "h-12" : "h-10"
        } ${getRankStyle(rank)}`}
      >
        {rank === 1 && (
          <Trophy className="mb-0.5 h-4 w-4 text-white drop-shadow-sm" />
        )}

        <span>{toFarsiNumber(rank)}</span>
      </div>

      <Link
        href={`/product/${product.id}`}
        className="group/image relative mt-8 mb-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-[#FCF9F5] transition-colors dark:bg-gradient-to-br dark:from-[#D4C5B0] dark:to-[#C6B59D]"
      >
        {hasDiscount && (
          <div className="absolute top-0 right-0 z-20 rounded-bl-xl bg-[#D95D39] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm">
            فروش ویژه
          </div>
        )}

        <Image
          src={imagePath}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 150px, 200px"
          className="z-10 object-contain p-2 mix-blend-multiply transition-transform duration-500 group-hover/image:scale-110"
        />
      </Link>

      <div className="flex flex-1 flex-col">
        <Link
          href={`/product/${product.id}`}
          className="mb-2 h-[48px] line-clamp-2 text-[13px] leading-6 font-bold text-[#333333] transition-colors hover:text-[#C68E58] dark:text-[#EAE0D5] dark:hover:text-[#FFD7BA] sm:text-[14px]"
        >
          {product.name}
        </Link>

        {/* تایمر و امتیاز */}
        <div className="mb-4 flex min-h-[26px] items-center justify-between">
          <div className="flex shrink-0 items-center gap-1">
            <span className="pt-0.5 text-[13px] font-black text-[#666] transition-colors dark:text-[#EAE0D5]">
              {toFarsiNumber(product.rating)}
            </span>

            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          </div>

          {product.hoursLeft && (
            <CountdownTimer hoursLeft={product.hoursLeft} />
          )}
        </div>

        {/* قیمت */}
        <div className="mt-auto flex flex-col justify-end">
          {hasDiscount ? (
            <div
              className="mb-0.5 flex w-full items-center justify-end gap-1.5"
              dir="rtl"
            >
              <span className="flex items-center justify-center rounded-[8px] bg-[#D95D39] px-2 py-0.5 text-[12px] leading-none font-black text-white shadow-sm sm:text-[13px]">
                {toFarsiNumber(product.discount)}٪
              </span>

              <span className="text-[13px] font-medium text-[#A1A1A1] line-through transition-colors dark:text-[#8C7A6B]">
                {toFarsiNumber(
                  product.oldPrice?.toLocaleString("en-US") ?? "",
                )}
              </span>
            </div>
          ) : (
            <div className="mb-1 h-[24px] w-full" />
          )}

          <div
            className="mt-1 flex w-full items-center justify-end gap-1"
            dir="rtl"
          >
            <span className="text-[18px] font-black tracking-tighter text-[#2C1E16] transition-colors dark:text-[#FFF8F0] sm:text-[22px]">
              {toFarsiNumber(product.price.toLocaleString("en-US"))}
            </span>

            <span className="pt-1 text-[10px] font-bold text-[#717171] transition-colors dark:text-[#C6B59D] sm:text-[11px]">
              تومان
            </span>
          </div>
        </div>

        <div className="mt-5">
          <button
            onClick={() =>
              addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: imagePath,
              } as any)
            }
            className="flex w-full items-center justify-center rounded-xl border border-[#C68E58] bg-[#C68E58] py-2.5 text-[11px] font-bold whitespace-nowrap text-white shadow-sm transition-colors duration-300 hover:bg-[#A87242] active:scale-95 dark:border-[#6A422D] dark:bg-[#6A422D] dark:text-[#F3E8E0] dark:shadow-none dark:hover:border-[#5A3826] dark:hover:bg-[#5A3826] sm:text-xs"
          >
            افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  );
}
