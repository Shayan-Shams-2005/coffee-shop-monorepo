
"use client";

import Image from "next/image";
import Link from "next/link";
import { CarouselCartButton } from "../../ui/CarouselCartButton";

interface BestsellerCardProps {
  product: any;
  rank: number;
}

const formatPrice = (price: number) => price.toLocaleString("fa-IR");

const getRankMedalStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return {
        medal:
          "from-[#FFF1A8] via-[#F5C928] to-[#B77908] border-[#FFEBA0] text-[#704000]",
        ribbon:
          "from-[#F9D65C] via-[#D99B13] to-[#A96808] border-[#FFE18A]",
        shadow: "drop-shadow-[0_3px_5px_rgba(212,151,20,0.4)]",
      };

    case 2:
      return {
        medal:
          "from-[#FFFFFF] via-[#C8D1DC] to-[#718096] border-[#E8EDF2] text-[#354052]",
        ribbon:
          "from-[#E6EBF0] via-[#AAB5C2] to-[#718096] border-[#DCE3EA]",
        shadow: "drop-shadow-[0_3px_5px_rgba(148,163,184,0.4)]",
      };

    case 3:
      return {
        medal:
          "from-[#FFD0A0] via-[#D98245] to-[#843E20] border-[#F4B982] text-[#55240F]",
        ribbon:
          "from-[#ECA16C] via-[#B9683D] to-[#793B25] border-[#F0B58C]",
        shadow: "drop-shadow-[0_3px_5px_rgba(180,83,40,0.4)]",
      };

    default:
      return null;
  }
};

const getRankBadgeStyle = (rank: number) => {
  return "bg-white text-[#8C7A6B] border border-[#F2E8DB] dark:bg-[#5C3A21]/90 dark:backdrop-blur-md dark:border-[#8C5E33]/60 dark:text-[#FFD7BA] shadow-sm";
};

export function BestsellerCard({ product, rank }: BestsellerCardProps) {
  const index = rank - 1;
  const folderNumber = (index % 5) + 1;
  const imagePath = `/p${folderNumber}/1.jpg`;

  const medalStyle = getRankMedalStyle(rank);

  return (
    <div className="w-[170px] sm:w-[200px] flex-shrink-0 flex flex-col snap-start bg-white dark:bg-[#231511] rounded-[20px] p-3 shadow-[0_4px_15px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] border border-[#F5EFE6] dark:border-[#3c2317] hover:shadow-[0_12px_25px_rgba(198,142,88,0.12)] dark:hover:shadow-[0_15px_30px_rgba(198,142,88,0.15)] hover:border-[#E3C3A4] dark:hover:border-[#C68E58] dark:hover:bg-[#2D1B15] transition-all duration-300 group/card relative">

      {/* Top three ranking medals */}
      {medalStyle ? (
        <div
          className={`absolute top-1.5 right-2 z-20 w-11 h-[58px] ${medalStyle.shadow}`}
          aria-label={`رتبه ${rank}`}
        >
          {/* Medal ribbons */}
          <div className="absolute top-[27px] left-[5px] flex gap-[3px]">
            <div
              className={`w-[13px] h-[27px] -rotate-[12deg] origin-top border-x border-b [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] bg-gradient-to-b ${medalStyle.ribbon}`}
            />
            <div
              className={`w-[13px] h-[27px] rotate-[12deg] origin-top border-x border-b [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] bg-gradient-to-b ${medalStyle.ribbon}`}
            />
          </div>

          {/* Medal body */}
          <div
            className={`absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-[2px] bg-gradient-to-br ${medalStyle.medal} flex items-center justify-center shadow-inner`}
          >
            <div className="absolute inset-[3px] rounded-full border border-white/50" />

            <span className="relative z-10 text-[19px] font-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.45)]">
              {rank.toLocaleString("fa-IR")}
            </span>
          </div>

          {/* Medal highlight */}
          <div className="absolute top-[5px] left-[13px] w-2 h-2 rounded-full bg-white/50 blur-[2px]" />
        </div>
      ) : (
        /* Other ranks */
        <div
          className={`absolute top-2 right-2 z-20 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full text-sm sm:text-base font-black transition-colors ${getRankBadgeStyle(
            rank
          )}`}
        >
          {rank}
        </div>
      )}

      {/* Product image */}
      <Link
        href={`/product/${product.id}`}
        className="relative w-full aspect-square mb-3 bg-gradient-to-br from-[#FFFDFB] to-[#FCF9F5] dark:from-[#D4C5B0] dark:to-[#C6B59D] rounded-[14px] flex items-center justify-center overflow-hidden border border-[#F5EFE6] dark:border-transparent transition-colors"
      >
        <Image
          src={imagePath}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 170px, 200px"
          className="object-contain p-3.5 mix-blend-multiply group-hover/card:scale-110 transition-transform duration-500 z-10"
        />
      </Link>

      {/* Product details */}
      <div className="flex flex-col flex-1">
        <Link
          href={`/product/${product.id}`}
          className="text-[13px] sm:text-[14px] text-[#333333] dark:text-[#EAE0D5] font-medium leading-relaxed h-[44px] mb-3 hover:text-[#C68E58] dark:hover:text-[#FFD7BA] transition-colors line-clamp-2 overflow-hidden"
        >
          {product.name}
        </Link>

        <div className="mt-auto mb-3 flex flex-col justify-end pt-2 h-[50px]">
          <div
            className="flex items-center justify-end gap-1.5 w-full mt-auto"
            dir="rtl"
          >
            <span className="text-[20px] sm:text-[24px] font-black text-[#2C1E16] dark:text-white tracking-tighter">
              {formatPrice(product.price)}
            </span>
            <span className="text-[10px] sm:text-[11px] text-[#717171] dark:text-[#A1A1A1] font-bold pt-1">
              تومان
            </span>
          </div>
        </div>

        {/* Add to cart */}
        <CarouselCartButton product={product} />
      </div>
    </div>
  );
}
