
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  PackageSearch,
  Tag,
  Timer,
  Infinity,
  Edit,
  Trash2,
  Layers3,
  Eye,
  TrendingUp,
  Boxes,
  Percent,
} from "lucide-react";

import { Product } from "../types";
import { toFarsiNumber } from "../constants";
import { ProductApi } from "../api";

interface ProductTableProps {
  products: Product[];
  onDelete: (id: number) => void;
  onResetFilters: () => void;
}

export function ProductTable({
  products,
  onDelete,
  onResetFilters,
}: ProductTableProps) {
  return (
    <section
      dir="rtl"
      className="
        relative z-0
        w-full min-w-0 overflow-clip rounded-[24px]
        border border-[#E9D7C4] dark:border-[#3B2921]
        bg-[#FCF9F5] dark:bg-[#1E1511]
        shadow-[0_5px_24px_rgba(91,58,35,0.045)]
        dark:shadow-[0_5px_24px_rgba(0,0,0,0.16)]
      "
    >
      <div className="w-full min-w-0">
        <table className="w-full table-fixed text-right text-[10px] sm:text-xs xl:text-sm">
          <colgroup>
            <col className="w-[21%]" />
            <col className="w-[8%]" />
            <col className="w-[8%]" />
            <col className="w-[16%]" />
            <col className="w-[8%]" />
            <col className="w-[13%]" />
            <col className="w-[6%]" />
            <col className="w-[6%]" />
            <col className="w-[7%]" />
            <col className="w-[7%]" />
          </colgroup>

          <thead>
            <tr className="text-[#8C7562] dark:text-[#B9A392] font-bold">
              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-2 py-4 text-right">
                <div className="flex items-center gap-1.5">
                  <PackageSearch className="w-3.5 h-3.5 shrink-0 text-[#B1845E]" />
                  محصول
                </div>
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                دسته‌بندی
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                برند
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                قیمت
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Percent className="w-3 h-3 text-[#B1845E]" />
                  تخفیف
                </div>
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Timer className="w-3 h-3 text-[#B1845E]" />
                  زمان پیشنهاد
                </div>
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <TrendingUp className="w-3 h-3 text-[#B1845E]" />
                  فروش
                </div>
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Eye className="w-3 h-3 text-[#B1845E]" />
                  بازدید
                </div>
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Boxes className="w-3 h-3 text-[#B1845E]" />
                  موجودی
                </div>
              </th>

              <th className="sticky top-0 z-20 bg-[#F8F1E9] dark:bg-[#291C16] border-b border-[#E9D7C4] dark:border-[#3B2921] px-1 py-4 text-center">
                عملیات
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E9D7C4]/70 dark:divide-[#3B2921]">
            {products.length > 0 ? (
              products.map((product) => (
                <TableRow
                  key={
                    (product as any).id ||
                    (product as any).productId ||
                    (product as any).ProductId
                  }
                  product={product}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <EmptyState onResetFilters={onResetFilters} />
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// ============================================================================
// Helpers
// ============================================================================

const getValStr = (obj: any): string => {
  if (!obj) return "";
  if (typeof obj === "string") return obj.trim();
  if (typeof obj === "number") return obj.toString();

  return String(
    obj.value || obj.Value || obj.name || obj.Name || ""
  ).trim();
};

const formatPrice = (value: number): string =>
  value.toLocaleString("fa-IR").replace(/٬/g, "٬\u200B");

// ============================================================================
// Product Row
// ============================================================================

function TableRow({
  product,
  onDelete,
}: {
  product: Product;
  onDelete: (id: number) => void;
}) {
  const pData = product as any;

  const variants = Array.isArray(pData.variants)
    ? pData.variants
    : Array.isArray(pData.Variants)
      ? pData.Variants
      : [];

  const attributes = Array.isArray(pData.attributes)
    ? pData.attributes
    : Array.isArray(pData.Attributes)
      ? pData.Attributes
      : [];

  const [selectedVariant, setSelectedVariant] = useState<any>(
    variants.length > 0 ? variants[0] : null
  );

  const [expandedGroups, setExpandedGroups] = useState<number[]>([]);

  const id = Number(
    pData.id ?? pData.productId ?? pData.ProductId ?? 0
  );

  const name =
    pData.name ||
    pData.productName ||
    pData.ProductName ||
    "بدون نام";

  const brand =
    pData.brand ||
    pData.brandName ||
    pData.BrandName ||
    "-";

  const category =
    pData.category ||
    pData.categoryName ||
    pData.CategoryName ||
    "-";

  const basePrice = Number(
    pData.initialPrice ||
      pData.InitialPrice ||
      pData.originalPrice ||
      pData.OriginalPrice ||
      pData.price ||
      pData.Price ||
      pData.basePrice ||
      pData.BasePrice ||
      0
  );

  const baseNewPrice = Number(
    pData.salePrice ||
      pData.SalePrice ||
      pData.newPrice ||
      pData.NewPrice ||
      0
  );

  const baseStock = Number(
    pData.stockQuantity ??
      pData.StockQuantity ??
      pData.stock ??
      pData.Stock ??
      0
  );

  const baseOfferEndDate =
    pData.offerEndDate ||
    pData.OfferEndDate ||
    pData.saleEndAt;

  const baseSalesVolume = Number(
    pData.soldQuantity ??
      pData.SoldQuantity ??
      pData.salesVolume ??
      pData.SalesVolume ??
      0
  );

  const views = Number(
    pData.views ??
      pData.Views ??
      pData.viewCount ??
      pData.ViewCount ??
      pData.totalViews ??
      pData.TotalViews ??
      0
  );

  const price = selectedVariant
    ? Number(
        selectedVariant.originalPrice ||
          selectedVariant.OriginalPrice ||
          selectedVariant.price ||
          selectedVariant.Price ||
          basePrice
      )
    : basePrice;

  const newPrice = selectedVariant
    ? Number(
        selectedVariant.salePrice ||
          selectedVariant.SalePrice ||
          selectedVariant.newPrice ||
          selectedVariant.NewPrice ||
          0
      )
    : baseNewPrice;

  const stock = selectedVariant
    ? Number(
        selectedVariant.stockQuantity ??
          selectedVariant.StockQuantity ??
          selectedVariant.stock ??
          selectedVariant.Stock ??
          0
      )
    : baseStock;

  const hasOffer = price > 0 && newPrice > 0 && newPrice < price;

  const offerEndDate = selectedVariant
    ? selectedVariant.offerEndDate ||
      selectedVariant.OfferEndDate ||
      selectedVariant.saleEndAt ||
      null
    : baseOfferEndDate;

  const salesVolume = selectedVariant
    ? Number(
        selectedVariant.soldQuantity ??
          selectedVariant.SoldQuantity ??
          selectedVariant.salesVolume ??
          selectedVariant.SalesVolume ??
          baseSalesVolume
      )
    : baseSalesVolume;

  const isOutOfStock = stock <= 0;

  const discountPercentage =
    hasOffer && price > 0
      ? Math.round(((price - newPrice) / price) * 100)
      : 0;

  let rawImage = pData.image;

  if (!rawImage) {
    const imgs = pData.images || pData.Images || [];
    const mainImg = imgs.find((i: any) => i.isMain || i.IsMain) || imgs[0];

    rawImage = mainImg
      ? mainImg.imageUrl || mainImg.ImageUrl
      : null;
  }

  const finalImage = rawImage
    ? ProductApi.getImageUrl(rawImage)
    : null;

  return (
    <tr
      className="
        group
        bg-[#FCF9F5] dark:bg-[#1E1511]
        hover:bg-[#F9F0E7] dark:hover:bg-[#291C16]
        transition-colors duration-200
      "
    >
      <td className="px-2 py-4 align-middle">
        <div className="flex items-start gap-1.5 xl:gap-2 min-w-0">
          <div
            className="
              relative w-9 h-9 sm:w-10 sm:h-10 xl:w-12 xl:h-12
              mt-0.5 rounded-xl shrink-0 p-0.5
              flex items-center justify-center overflow-hidden
              bg-[#F5EBDD] dark:bg-[#2A1D17]
              border border-[#E9D7C4] dark:border-[#493023]
              group-hover:border-[#C68E58]/60
              transition-colors
            "
          >
            {finalImage ? (
              <img
                src={finalImage}
                alt={name}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  e.currentTarget.nextElementSibling?.classList.remove("hidden");
                }}
              />
            ) : null}

            <PackageSearch
              className={`w-5 h-5 text-[#C68E58]/60 dark:text-[#80634F] ${
                finalImage ? "hidden" : ""
              }`}
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0 flex-1">
            <span
              title={name}
              className="font-black text-[10px] sm:text-[11px] xl:text-xs leading-5 text-[#4A3022] dark:text-[#F0E3D8] line-clamp-2 break-words"
            >
              {name}
            </span>

            {variants.length > 0 && attributes.length > 0 && (
              <div className="flex flex-col gap-1.5 mt-0.5 min-w-0">
                {attributes.map((attr: any, idx: number) => {
                  const attrName = getValStr(attr);

                  const attrVals = Array.isArray(attr.values)
                    ? attr.values
                    : Array.isArray(attr.Values)
                      ? attr.Values
                      : [];

                  if (attrVals.length === 0) return null;

                  const isExpanded = expandedGroups.includes(idx);
                  const visibleVals = isExpanded
                    ? attrVals
                    : attrVals.slice(0, 2);

                  const hiddenCount = attrVals.length - 2;

                  return (
                    <div
                      key={`attr-${idx}`}
                      className="flex items-center gap-1 flex-wrap min-w-0"
                    >
                      <span className="text-[9px] text-[#9A806B] dark:text-[#A99585] font-bold">
                        {attrName}:
                      </span>

                      {visibleVals.map((v: any, vIdx: number) => {
                        const valStr = getValStr(v);
                        if (!valStr) return null;

                        const selValues = selectedVariant
                          ? Array.isArray(selectedVariant.attributeValues)
                            ? selectedVariant.attributeValues
                            : Array.isArray(selectedVariant.AttributeValues)
                              ? selectedVariant.AttributeValues
                              : []
                          : [];

                        const isSelected = selValues.some(
                          (av: any) => getValStr(av) === valStr
                        );

                        return (
                          <button
                            key={`v-${vIdx}`}
                            type="button"
                            title={valStr}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();

                              if (isSelected) {
                                setSelectedVariant(null);
                              } else {
                                const matchedVariant = variants.find(
                                  (vr: any) => {
                                    const vrVals = Array.isArray(
                                      vr.attributeValues
                                    )
                                      ? vr.attributeValues
                                      : Array.isArray(vr.AttributeValues)
                                        ? vr.AttributeValues
                                        : [];

                                    return vrVals.some(
                                      (av: any) =>
                                        getValStr(av) === valStr
                                    );
                                  }
                                );

                                if (matchedVariant) {
                                  setSelectedVariant(matchedVariant);
                                }
                              }
                            }}
                            className={`
                              max-w-full truncate
                              text-[9px] px-1.5 py-1 rounded-md font-bold
                              border transition-all cursor-pointer
                              ${
                                isSelected
                                  ? "bg-[#A96F43] text-white border-[#A96F43] shadow-sm dark:bg-[#C68E58] dark:text-[#21150F] dark:border-[#C68E58]"
                                  : "bg-white dark:bg-[#2A1D17] text-[#8C7A6B] dark:text-[#C7B5A5] border-[#E9D7C4] dark:border-[#493023] hover:border-[#C68E58] hover:text-[#A96F43] dark:hover:text-[#E0AD7D]"
                              }
                            `}
                          >
                            {valStr}
                          </button>
                        );
                      })}

                      {!isExpanded && hiddenCount > 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setExpandedGroups((prev) => [...prev, idx]);
                          }}
                          className="
                            text-[9px] text-[#A96F43] dark:text-[#D6A477]
                            hover:bg-[#C68E58]/15
                            bg-[#C68E58]/10
                            transition-colors font-bold
                            px-1.5 py-1 rounded-md
                          "
                        >
                          +{toFarsiNumber(hiddenCount)}
                        </button>
                      )}
                    </div>
                  );
                })}

                {expandedGroups.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setExpandedGroups([]);
                    }}
                    className="
                      text-[9px] w-max
                      text-rose-500 hover:text-rose-600
                      bg-rose-50 hover:bg-rose-100
                      dark:bg-rose-500/10 dark:hover:bg-rose-500/20
                      transition-colors font-bold
                      px-1.5 py-1 rounded-md
                    "
                  >
                    بستن گزینه‌ها
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </td>

      <td className="px-1 py-4 align-middle text-center">
        <span
          title={category}
          className="inline-flex items-center justify-center gap-1 text-[#8C7562] dark:text-[#C7B5A5] text-[9px] sm:text-[10px] font-bold max-w-full"
        >
          <Layers3 className="w-3 h-3 shrink-0 text-[#B1845E]" />
          <span className="truncate">{category}</span>
        </span>
      </td>

      <td className="px-1 py-4 align-middle text-center">
        <span
          title={brand}
          className="inline-flex items-center justify-center gap-1 text-[#8C7562] dark:text-[#C7B5A5] text-[9px] sm:text-[10px] font-bold max-w-full"
        >
          <Tag className="w-3 h-3 shrink-0 text-[#B1845E]" />
          <span className="truncate">{brand}</span>
        </span>
      </td>

      <td className="px-1.5 py-4 text-center align-middle">
        <div className="w-full min-w-0 flex flex-col items-center justify-center gap-1.5">
          {hasOffer ? (
            <>
              <span
                className="
                  w-full min-w-0
                  font-black text-rose-600 dark:text-rose-400
                  text-[10px] sm:text-[11px] xl:text-xs
                  leading-5 tabular-nums
                  break-words [overflow-wrap:anywhere]
                "
                dir="rtl"
              >
                {formatPrice(newPrice)}
              </span>

              <span
                className="
                  w-full min-w-0
                  text-[#A18B79] dark:text-[#8D7969]
                  line-through text-[9px] sm:text-[10px]
                  font-bold leading-4 tabular-nums
                  break-words [overflow-wrap:anywhere]
                "
                dir="rtl"
              >
                {formatPrice(price)}
              </span>
            </>
          ) : (
            <span
              className="
                w-full min-w-0
                font-black text-[#4A3022] dark:text-[#E0AD7D]
                text-[10px] sm:text-[11px] xl:text-xs
                leading-5 tabular-nums
                break-words [overflow-wrap:anywhere]
              "
              dir="rtl"
            >
              {formatPrice(price)}
            </span>
          )}
        </div>
      </td>

      <td className="px-1 py-4 text-center align-middle">
        {hasOffer ? (
          <span
            className="
              inline-flex items-center justify-center
              min-w-[38px] px-1.5 py-1.5
              rounded-lg
              bg-rose-50 dark:bg-rose-500/10
              border border-rose-200 dark:border-rose-500/20
              text-rose-600 dark:text-rose-400
              text-[9px] sm:text-[10px]
              font-black whitespace-nowrap
            "
          >
            {toFarsiNumber(discountPercentage)}٪
          </span>
        ) : (
          <span className="text-[#B9A392] dark:text-[#715C4C] font-bold text-base">
            —
          </span>
        )}
      </td>

      <td className="px-1 py-4 text-center align-middle">
        {hasOffer ? (
          offerEndDate ? (
            <div className="inline-flex max-w-full items-center justify-center gap-1 text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200/80 dark:border-rose-500/20 px-1.5 py-1.5 rounded-lg text-[9px] font-bold">
              <Timer className="w-3 h-3 shrink-0" />
              <CountdownTimer targetDate={offerEndDate} />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center gap-1 text-[#A96F43] dark:text-[#E0AD7D] bg-[#C68E58]/10 border border-[#C68E58]/20 px-1.5 py-1.5 rounded-lg text-[9px] font-bold">
              <Infinity className="w-3 h-3" />
              دائمی
            </div>
          )
        ) : (
          <span className="text-[#B9A392] dark:text-[#715C4C] font-bold text-base">
            —
          </span>
        )}
      </td>

      <td className="px-1 py-4 text-center align-middle">
        <span className="inline-flex items-center justify-center min-w-7 px-1.5 py-1 rounded-lg bg-[#F5EBDD] dark:bg-[#2A1D17] text-[#76563F] dark:text-[#D6B79B] text-[10px] font-black">
          {toFarsiNumber(salesVolume)}
        </span>
      </td>

      <td className="px-1 py-4 text-center align-middle">
        <span className="inline-flex items-center justify-center gap-0.5 min-w-7 px-1 py-1 rounded-lg bg-sky-50 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-500/20 text-sky-700 dark:text-sky-400 text-[9px] sm:text-[10px] font-black">
          <Eye className="w-2.5 h-2.5 shrink-0" />
          {toFarsiNumber(views)}
        </span>
      </td>

      <td className="px-1 py-4 text-center align-middle">
        {!isOutOfStock ? (
          <span className="inline-flex items-center justify-center gap-0.5 px-1.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[9px] font-bold whitespace-nowrap">
            {toFarsiNumber(stock)}
            <span>عدد</span>
          </span>
        ) : (
          <span className="inline-flex items-center justify-center text-rose-600 bg-rose-50 dark:text-rose-400 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 px-1.5 py-1.5 rounded-lg text-[9px] font-bold whitespace-nowrap">
            ناموجود
          </span>
        )}
      </td>

      <td className="px-1 py-4 text-center align-middle">
        <div className="flex items-center justify-center gap-1">
          <Link
            href={`/admin/products/edit?id=${id}`}
            title="ویرایش محصول"
            className="
              w-7 h-7 xl:w-8 xl:h-8 inline-flex items-center justify-center
              rounded-lg
              text-[#A96F43] dark:text-[#D6A477]
              bg-[#F5EBDD] dark:bg-[#2A1D17]
              border border-[#E9D7C4] dark:border-[#493023]
              hover:bg-[#EBD7C2] dark:hover:bg-[#493023]
              hover:border-[#C68E58]
              transition-all
            "
          >
            <Edit className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => onDelete(id)}
            title="حذف محصول"
            className="
              w-7 h-7 xl:w-8 xl:h-8 inline-flex items-center justify-center
              rounded-lg
              text-rose-500
              bg-rose-50 dark:bg-rose-500/10
              border border-rose-100 dark:border-rose-500/20
              hover:bg-rose-100 dark:hover:bg-rose-500/20
              hover:border-rose-300 dark:hover:border-rose-500/40
              transition-all
            "
          >
            <Trash2 className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ============================================================================
// Empty State
// ============================================================================

function EmptyState({
  onResetFilters,
}: {
  onResetFilters: () => void;
}) {
  return (
    <tr>
      <td colSpan={10} className="px-4 py-20 text-center">
        <div className="mx-auto w-16 h-16 rounded-2xl flex items-center justify-center bg-[#F5EBDD] dark:bg-[#2A1D17] border border-[#E9D7C4] dark:border-[#493023]">
          <Search className="w-7 h-7 text-[#B1845E] dark:text-[#A99585]" />
        </div>

        <h3 className="mt-5 text-sm font-black text-[#4A3022] dark:text-[#F0E3D8]">
          محصولی پیدا نشد
        </h3>

        <p className="mt-2 text-xs text-[#9A8573] dark:text-[#A99585]">
          هیچ محصولی با فیلترهای انتخاب‌شده مطابقت ندارد.
        </p>

        <button
          type="button"
          onClick={onResetFilters}
          className="
            inline-flex items-center justify-center
            mt-5 px-4 py-2.5 rounded-xl
            bg-[#A96F43] hover:bg-[#925B34]
            dark:bg-[#C68E58] dark:hover:bg-[#D49A65]
            text-white dark:text-[#21150F]
            font-bold text-xs
            transition-colors
          "
        >
          حذف فیلترها
        </button>
      </td>
    </tr>
  );
}

// ============================================================================
// Countdown Timer
// ============================================================================

function CountdownTimer({
  targetDate,
}: {
  targetDate: string | Date;
}) {
  const [timeLeft, setTimeLeft] = useState<{
    d: number;
    h: number;
    m: number;
    s: number;
  } | null>(null);

  const isValidDate = !isNaN(new Date(targetDate).getTime());

  useEffect(() => {
    if (!isValidDate) return;

    const target = new Date(targetDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
      } else {
        setTimeLeft({
          d: Math.floor(diff / (1000 * 60 * 60 * 24)),
          h: Math.floor((diff / (1000 * 60 * 60)) % 24),
          m: Math.floor((diff / 1000 / 60) % 60),
          s: Math.floor((diff / 1000) % 60),
        });
      }
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate, isValidDate]);

  if (!isValidDate) return <span>نامشخص</span>;

  if (!timeLeft) return <span className="opacity-0">...</span>;

  if (
    timeLeft.d === 0 &&
    timeLeft.h === 0 &&
    timeLeft.m === 0 &&
    timeLeft.s === 0
  ) {
    return <span>پایان یافته</span>;
  }

  const pad = (num: number) => num.toString().padStart(2, "0");

  const timeString = `${
    timeLeft.d > 0 ? timeLeft.d + ":" : ""
  }${pad(timeLeft.h)}:${pad(timeLeft.m)}:${pad(timeLeft.s)}`;

  return (
    <span dir="ltr" className="tracking-wider inline-block">
      {toFarsiNumber(timeString)}
    </span>
  );
}
