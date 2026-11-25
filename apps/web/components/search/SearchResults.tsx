
"use client";

import Link from "next/link";
import { Loader2, ArrowLeft } from "lucide-react";
import { SearchApi } from "./api";
import { formatPrice } from "./search.utils";

type SearchResultsProps = {
  query: string;
  results: any[];
  isLoading: boolean;
  onClose: () => void;
};

export function SearchResults({
  query,
  results,
  isLoading,
  onClose,
}: SearchResultsProps) {
  return (
    <div className="p-3 sm:p-4">
      <div className="flex items-center justify-between mb-3 px-1">
        <h3
          className="
            font-black text-sm
            text-[#493225]
            dark:text-[#F0E0D0]
          "
        >
          نتایج جستجو
        </h3>

        <button
          type="button"
          onClick={onClose}
          className="
            text-xs
            text-[#987B61]
            dark:text-[#A88D77]
            hover:text-[#B9783F]
            dark:hover:text-[#D99A5B]
            transition-colors
          "
        >
          بستن
        </button>
      </div>

      {isLoading ? (
        <div
          className="
            flex flex-col
            items-center justify-center
            py-10
            gap-3
            text-[#B9783F]
            dark:text-[#D99A5B]
          "
        >
          <Loader2 className="w-7 h-7 animate-spin" />

          <span
            className="
              text-sm font-bold
              text-[#90765F]
              dark:text-[#B99A7D]
            "
          >
            در حال جستجو...
          </span>
        </div>
      ) : results.length > 0 ? (
        <div className="flex flex-col gap-1">
          {results.map((product: any) => {
            const productId =
              product.productId || product.id;

            const productName =
              product.productName || product.name;

            const rawImages =
              product.images || product.Images || [];

            const mainImage =
              rawImages.find(
                (image: any) =>
                  image.isMain || image.IsMain
              ) || rawImages[0];

            const imageUrl = mainImage
              ? SearchApi.getImageUrl(
                  mainImage.imageUrl ||
                    mainImage.ImageUrl
                )
              : "/placeholder.png";

            const basePrice = Number(
              product.price ||
                product.originalPrice ||
                0
            );

            const salePrice = Number(
              product.newPrice ||
                product.salePrice ||
                0
            );

            const isDiscounted =
              product.hasOffer &&
              salePrice > 0 &&
              salePrice < basePrice;

            return (
              <Link
                key={productId}
                href={`/product/${productId}`}
                onClick={onClose}
                className="
                  flex items-center
                  gap-3
                  p-2
                  rounded-xl
                  hover:bg-[#F1E5D6]
                  dark:hover:bg-[#30231B]
                  transition-colors
                  group
                "
              >
                <div
                  className="
                    w-11 h-11
                    shrink-0
                    rounded-lg
                    bg-[#F5EBDD]
                    dark:bg-[#F5EDE4]
                    border
                    border-[#E1CBB3]
                    dark:border-[#60432E]
                    flex items-center justify-center
                    p-1
                  "
                >
                  <img
                    src={imageUrl}
                    alt={productName}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4
                    className="
                      font-bold
                      text-sm
                      text-[#493225]
                      dark:text-[#F0E0D0]
                      truncate
                      group-hover:text-[#B9783F]
                      dark:group-hover:text-[#D99A5B]
                      transition-colors
                    "
                  >
                    {productName}
                  </h4>

                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span
                      className="
                        text-xs font-black
                        text-[#5A3925]
                        dark:text-[#E7C6A5]
                      "
                    >
                      {formatPrice(
                        isDiscounted
                          ? salePrice
                          : basePrice
                      )}{" "}
                      تومان
                    </span>

                    {isDiscounted && (
                      <span
                        className="
                          text-[10px]
                          text-[#987B61]
                          dark:text-[#A88D77]
                          line-through
                        "
                      >
                        {formatPrice(basePrice)}
                      </span>
                    )}
                  </div>
                </div>

                <ArrowLeft
                  className="
                    w-4 h-4
                    shrink-0
                    text-[#B9783F]
                    dark:text-[#D99A5B]
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                  "
                />
              </Link>
            );
          })}
        </div>
      ) : (
        <div
          className="
            text-center
            py-10
            text-sm
            text-[#987B61]
            dark:text-[#A88D77]
          "
        >
          محصولی با نام «{query}» یافت نشد.
        </div>
      )}
    </div>
  );
}
