
import Link from "next/link";
import { UIBrand } from "./types";

interface BrandCardProps {
  brand: UIBrand;
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link
      href={`/brand/${brand.id}`}
      className="
        flex-shrink-0 snap-start
        group block cursor-pointer
        animate-in fade-in zoom-in-95 duration-500
      "
    >
      <div
        className="
          relative overflow-hidden
          w-[140px] h-[140px]
          sm:w-[160px] sm:h-[160px]

          flex flex-col items-center justify-between
          p-4

          rounded-[22px] sm:rounded-[26px]

          bg-[#FFFCF6]
          dark:bg-[#241811]

          border border-[#F0DFC9]
          dark:border-[#493124]

          shadow-[0_4px_15px_rgba(174,130,82,0.06)]
          dark:shadow-[0_5px_16px_rgba(0,0,0,0.28)]

          group-hover:border-[#C99A6B]
          dark:group-hover:border-[#A66B42]

          group-hover:shadow-[0_10px_24px_rgba(174,130,82,0.13)]
          dark:group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.42)]

          group-hover:-translate-y-1

          transition-all duration-300
        "
      >
        {/* Decorative Accent */}
        <div
          aria-hidden="true"
          className="
            absolute top-0 right-0
            w-12 h-1
            bg-[#C99A6B]
            dark:bg-[#A66B42]
            rounded-bl-full
            transition-all duration-300
            group-hover:w-20
          "
        />

        {/* Brand Image or Initial */}
        <div className="relative z-10 w-full flex-1 flex items-center justify-center mt-2 overflow-hidden">
          {brand.image ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={brand.image}
                alt={brand.name}
                loading="lazy"
                className="
                  max-w-[80%] max-h-[80%]
                  object-contain
                  group-hover:scale-110
                  transition-transform duration-500
                "
              />

              {/* Dark mode image brightness overlay */}
              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  pointer-events-none
                  bg-transparent
                  dark:bg-black/20
                  transition-colors duration-300
                "
              />
            </div>
          ) : (
            <span
              className="
                text-[40px] font-black
                text-[#A77C52]/50
                dark:text-[#C58B5A]/30
                group-hover:text-[#805638]
                dark:group-hover:text-[#D49A68]/70
                transition-colors duration-300
                uppercase
              "
            >
              {brand.name.charAt(0)}
            </span>
          )}
        </div>

        {/* Brand Name */}
        <span
          className="
            relative z-10
            text-[13px] sm:text-[14px]
            font-bold
            text-[#513521]
            dark:text-[#F0DFCE]
            group-hover:text-[#805638]
            dark:group-hover:text-[#D49A68]
            transition-colors
            truncate max-w-full
            pb-1 mt-1
          "
        >
          {brand.name}
        </span>
      </div>
    </Link>
  );
}
