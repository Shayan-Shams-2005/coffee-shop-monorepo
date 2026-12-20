
"use client";

import { useMemo } from "react";

import {
  Percent,
  Clock,
  Package,
  Plus,
  Wallet,
  Trash2,
  X,
  ListChecks,
  SlidersHorizontal,
  Layers3,
  Check,
  Ban,
} from "lucide-react";

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

import {
  ProductFormData,
  ProductOption,
  ProductVariant,
  OptionGroup,
  VariantSelection,
} from "../../types";

interface Props {
  formData: ProductFormData;
  setFormData: React.Dispatch<React.SetStateAction<ProductFormData>>;
}

const MAX_OPTIONS_PER_GROUP = 6;
const MAX_OPTION_GROUPS = 4;
const MAX_GENERATED_VARIANTS = 200;

const OPTION_GROUP_TITLE_LIMIT = 40;
const OPTION_NAME_LIMIT = 40;

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createOption(): ProductOption {
  return {
    id: createId(),
    name: "",
  };
}

function createGroup(): OptionGroup {
  return {
    id: createId(),
    name: "",
    options: [createOption()],
  };
}

function createVariant(
  selections: VariantSelection[],
  combo: string
): ProductVariant {
  return {
    id: createId(),
    combo,
    selections,
    price: 0,
    newPrice: 0,
    stock: 0,
    sku: "",
    hasOffer: false,
    offerEndDate: undefined,
    isActive: true,
  };
}

function getSelectionKey(selections: VariantSelection[]) {
  return [...selections]
    .sort((a, b) => a.groupId.localeCompare(b.groupId))
    .map((item) => `${item.groupId}:${item.optionId}`)
    .join("|");
}

function getCombinationCount(groups: OptionGroup[]) {
  if (!groups.length) return 0;

  const counts = groups.map(
    (group) =>
      group.options.filter((option) => option.name.trim()).length
  );

  if (counts.some((count) => count === 0)) return 0;

  return counts.reduce((total, count) => total * count, 1);
}

function generateCombinations(groups: OptionGroup[]) {
  const validGroups = groups.map((group) => ({
    ...group,
    options: group.options.filter((option) => option.name.trim()),
  }));

  if (
    !validGroups.length ||
    validGroups.some((group) => group.options.length === 0)
  ) {
    return [];
  }

  const result: {
    selections: VariantSelection[];
    combo: string;
  }[] = [];

  const build = (
    groupIndex: number,
    selections: VariantSelection[],
    names: string[]
  ) => {
    if (groupIndex === validGroups.length) {
      result.push({
        selections: [...selections],
        combo: names.join(" / "),
      });

      return;
    }

    const group = validGroups[groupIndex];

    for (const option of group.options) {
      build(
        groupIndex + 1,
        [
          ...selections,
          {
            groupId: group.id,
            optionId: option.id,
          },
        ],
        [...names, option.name]
      );
    }
  };

  build(0, [], []);

  return result;
}

function reconcileVariants(
  groups: OptionGroup[],
  previousVariants: ProductVariant[]
) {
  const combinations = generateCombinations(groups);

  const previousMap = new Map(
    previousVariants.map((variant) => [
      getSelectionKey(variant.selections || []),
      variant,
    ])
  );

  return combinations.map(({ selections, combo }) => {
    const key = getSelectionKey(selections);
    const previous = previousMap.get(key);

    if (previous) {
      return {
        ...previous,
        combo,
        selections,
      };
    }

    return createVariant(selections, combo);
  });
}

function normalizeNumber(value: string, max: number) {
  const englishValue = value.replace(/[۰-۹]/g, (digit) =>
    "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(digit)] || digit
  );

  return Math.min(
    parseInt(englishValue.replace(/\D/g, ""), 10) || 0,
    max
  );
}

function formatNumber(value: number) {
  return value ? value.toLocaleString("fa-IR") : "";
}

function getFinalPrice(variant: ProductVariant) {
  if (
    variant.hasOffer &&
    variant.newPrice > 0 &&
    variant.newPrice < variant.price
  ) {
    return variant.newPrice;
  }

  return variant.price;
}

function getDiscountPercent(variant: ProductVariant) {
  if (
    !variant.hasOffer ||
    variant.price <= 0 ||
    variant.newPrice <= 0 ||
    variant.newPrice >= variant.price
  ) {
    return 0;
  }

  return Math.round(
    ((variant.price - variant.newPrice) / variant.price) * 100
  );
}

export function VariantPricingSection({
  formData,
  setFormData,
}: Props) {
  const groups = formData.optionGroups || [];
  const variants = formData.variants || [];

  const totalOptions = groups.reduce(
    (total, group) => total + group.options.length,
    0
  );

  const combinationCount = getCombinationCount(groups);

  const isCombinationLimitExceeded =
    combinationCount > MAX_GENERATED_VARIANTS;

  const updateGroups = (
    updater: (previous: OptionGroup[]) => OptionGroup[]
  ) => {
    setFormData((previous) => {
      const nextGroups = updater(previous.optionGroups || []);
      const nextCount = getCombinationCount(nextGroups);

      if (nextCount > MAX_GENERATED_VARIANTS) {
        return previous;
      }

      return {
        ...previous,
        optionGroups: nextGroups,
        variants: reconcileVariants(
          nextGroups,
          previous.variants || []
        ),
      };
    });
  };

  const updateGroupName = (groupId: string, name: string) => {
    updateGroups((previous) =>
      previous.map((group) =>
        group.id === groupId ? { ...group, name } : group
      )
    );
  };

  const updateOptionName = (
    groupId: string,
    optionId: string,
    name: string
  ) => {
    updateGroups((previous) =>
      previous.map((group) =>
        group.id === groupId
          ? {
              ...group,
              options: group.options.map((option) =>
                option.id === optionId
                  ? { ...option, name }
                  : option
              ),
            }
          : group
      )
    );
  };

  const addGroup = () => {
    updateGroups((previous) =>
      previous.length < MAX_OPTION_GROUPS
        ? [...previous, createGroup()]
        : previous
    );
  };

  const removeGroup = (groupId: string) => {
    updateGroups((previous) =>
      previous.filter((group) => group.id !== groupId)
    );
  };

  const addOption = (groupId: string) => {
    updateGroups((previous) =>
      previous.map((group) => {
        if (
          group.id !== groupId ||
          group.options.length >= MAX_OPTIONS_PER_GROUP
        ) {
          return group;
        }

        return {
          ...group,
          options: [...group.options, createOption()],
        };
      })
    );
  };

  const removeOption = (
    groupId: string,
    optionId: string
  ) => {
    updateGroups((previous) =>
      previous.map((group) =>
        group.id === groupId
          ? {
              ...group,
              options: group.options.filter(
                (option) => option.id !== optionId
              ),
            }
          : group
      )
    );
  };

  const updateVariant = (
    variantId: string,
    changes: Partial<ProductVariant>
  ) => {
    setFormData((previous) => ({
      ...previous,
      variants: (previous.variants || []).map((variant) =>
        variant.id === variantId
          ? { ...variant, ...changes }
          : variant
      ),
    }));
  };

  const toggleDiscount = (variant: ProductVariant) => {
    updateVariant(variant.id, {
      hasOffer: !variant.hasOffer,
      newPrice: !variant.hasOffer ? variant.newPrice : 0,
      offerEndDate: !variant.hasOffer
        ? variant.offerEndDate
        : undefined,
    });
  };

  const updateDiscountPercent = (
    variant: ProductVariant,
    percent: number
  ) => {
    const safePercent = Math.min(Math.max(percent, 0), 99);

    const calculatedPrice =
      variant.price > 0
        ? Math.round(
            (variant.price * (100 - safePercent)) / 100
          )
        : 0;

    updateVariant(variant.id, {
      newPrice: calculatedPrice,
    });
  };

  const validVariants = useMemo(
    () =>
      variants.filter(
        (variant) =>
          variant.isActive &&
          variant.price > 0 &&
          variant.selections?.length === groups.length
      ),
    [variants, groups.length]
  );

  const cheapestVariant =
    validVariants.length > 0
      ? validVariants.reduce((cheapest, variant) =>
          getFinalPrice(variant) < getFinalPrice(cheapest)
            ? variant
            : cheapest
        )
      : undefined;

  const minimumPrice = cheapestVariant
    ? getFinalPrice(cheapestVariant)
    : 0;

  const compactInputClasses = `
    w-full h-9
    bg-white dark:bg-[#1A110D]
    border border-[#E6D5C2] dark:border-[#43291D]
    rounded-lg px-2.5
    text-xs font-medium
    text-[#493326] dark:text-[#EAE0D5]
    placeholder:text-[#B7A391] dark:placeholder:text-[#766052]
    outline-none transition-all duration-200
    hover:border-[#D2AD88] dark:hover:border-[#68452F]
    focus:border-[#C68E58]
    focus:ring-2 focus:ring-[#C68E58]/10
  `;

  const discountInputClasses = `
    w-full h-8
    bg-[#FFEFEC] dark:bg-[#211510]
    border border-[#E6B8AF] dark:border-rose-500/25
    rounded-lg px-2
    text-[11px] font-medium
    text-[#963F3B] dark:text-rose-300
    placeholder:text-[#B9827B] dark:placeholder:text-[#766052]
    outline-none transition-all duration-200
    hover:border-[#D99B91] dark:hover:border-rose-500/40
    focus:border-[#C45F56]
    focus:ring-1 focus:ring-rose-500/15
  `;

  const groupTitleInputClasses = `
    w-full h-8
    bg-white dark:bg-[#1A110D]
    border border-[#E6D5C2] dark:border-[#43291D]
    rounded-lg px-2.5
    text-[11px] font-medium
    text-[#493326] dark:text-[#EAE0D5]
    placeholder:text-[#B7A391] dark:placeholder:text-[#766052]
    outline-none transition-all duration-200
    hover:border-[#D2AD88] dark:hover:border-[#68452F]
    focus:border-[#C68E58]
    focus:ring-2 focus:ring-[#C68E58]/10
  `;

  const getVariantLabel = (variant: ProductVariant) => {
    return variant.combo || "ترکیب بدون عنوان";
  };

  return (
    <div
      className="space-y-5 animate-in fade-in duration-300"
      dir="rtl"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-extrabold text-[#493426] dark:text-[#EAE0D5]">
            مدیریت تنوع‌های محصول
          </h3>

          <p className="text-[11px] text-[#8F7D6D] dark:text-[#A99585] mt-1">
            ابتدا گروه‌ها و گزینه‌ها را تعریف کنید؛ سپس برای هر ترکیب قیمت و موجودی جداگانه تعیین کنید.
          </p>
        </div>

        {groups.length < MAX_OPTION_GROUPS && (
          <button
            type="button"
            onClick={addGroup}
            className="min-h-[42px] px-4 flex items-center justify-center gap-2 rounded-xl bg-[#F4E9DC] hover:bg-[#EEDCC9] dark:bg-[#38241A] dark:hover:bg-[#493022] border border-[#E5D2BC] dark:border-[#543725] text-[#A87242] dark:text-[#E4B68D] text-xs font-extrabold transition-all active:scale-[0.98]"
          >
            <Plus className="w-4 h-4" />
            افزودن گروه جدید
          </button>
        )}
      </div>

      {/* Summary */}
      {groups.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#FFFCF7] to-[#F0E0CC] dark:from-[#332318] dark:to-[#21160F] border border-[#E3C9AA] dark:border-[#503725]">
            <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#C99565] text-white">
              <SlidersHorizontal className="w-5 h-5" />
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#805A3D] dark:text-[#C49A70]">
                گروه‌های تنوع
              </p>

              <p className="text-lg font-black text-[#49301F] dark:text-[#F1DCC2] tabular-nums">
                {groups.length.toLocaleString("fa-IR")}
                <span className="text-[10px] mr-1 font-semibold">
                  / {MAX_OPTION_GROUPS}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#FBFBF3] to-[#E2E7D1] dark:from-[#2D2A1B] dark:to-[#1E1D14] border border-[#D9DEC2] dark:border-[#48442B]">
            <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#899263] text-white">
              <Package className="w-5 h-5" />
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#687247] dark:text-[#B9B17A]">
                مجموع گزینه‌ها
              </p>

              <p className="text-lg font-black text-[#41482D] dark:text-[#E9E2B9] tabular-nums">
                {totalOptions.toLocaleString("fa-IR")}
              </p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center gap-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#F5F1FC] to-[#E8E0F5] dark:from-[#292033] dark:to-[#211827] border border-[#D9CDEB] dark:border-[#493754]">
            <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#9278B2] text-white">
              <Layers3 className="w-5 h-5" />
            </div>

            <div>
              <p className="text-[10px] font-bold text-[#765D91] dark:text-[#C2A8DF]">
                ترکیب‌های ایجادشده
              </p>

              <p className="text-lg font-black text-[#514064] dark:text-[#E4D6F4] tabular-nums">
                {variants.length.toLocaleString("fa-IR")}
                <span className="text-[10px] mr-1 font-semibold">
                  / {MAX_GENERATED_VARIANTS}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Groups */}
      <div className="space-y-4">
        {groups.map((group, groupIdx) => (
          <section
            key={group.id}
            className="overflow-hidden rounded-2xl border border-[#E8D9C8] dark:border-[#43291D] bg-white dark:bg-[#1A110D] shadow-[0_2px_12px_rgba(104,72,43,0.035)]"
          >
            <div className="p-3.5 sm:p-4 bg-[#FBF6EF] dark:bg-[#251811] border-b border-[#E8D9C8] dark:border-[#43291D]">
              <div className="flex items-end gap-2.5">
                <div className="w-8 h-8 shrink-0 rounded-lg bg-white dark:bg-[#38241A] border border-[#E8D5C1] dark:border-[#543725] flex items-center justify-center text-[#B47C4E] mb-0.5">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>

                <div className="w-full max-w-[250px] min-w-0">
                  <label className="block text-[10px] font-extrabold text-[#806C5C] dark:text-[#B49B86] mb-1">
                    عنوان گروه تنوع
                  </label>

                  <input
                    type="text"
                    placeholder="مثلاً وزن یا نوع آسیاب"
                    value={group.name}
                    maxLength={OPTION_GROUP_TITLE_LIMIT}
                    onChange={(event) =>
                      updateGroupName(group.id, event.target.value)
                    }
                    className={groupTitleInputClasses}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => removeGroup(group.id)}
                  aria-label="حذف گروه"
                  title="حذف کل گروه"
                  className="w-8 h-8 shrink-0 mb-0.5 flex items-center justify-center rounded-lg bg-[#FFF5F4] dark:bg-[#321B18] border border-[#F0D1CD] dark:border-[#59302A] text-[#D34D4D] hover:bg-[#FCEAE8] dark:hover:bg-[#3D211D] transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-3 sm:p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#8F7D6D] dark:text-[#A99585]">
                    گزینه‌های این گروه
                  </span>

                  <span className="text-[10px] font-black text-[#A87242] dark:text-[#D5A476]">
                    {group.options.length.toLocaleString("fa-IR")} /{" "}
                    {MAX_OPTIONS_PER_GROUP.toLocaleString("fa-IR")}
                  </span>
                </div>

                {group.options.length < MAX_OPTIONS_PER_GROUP && (
                  <button
                    type="button"
                    onClick={() => addOption(group.id)}
                    className="min-h-[30px] px-2.5 flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#BD8B60]/60 hover:border-[#B77A4B] bg-[#F8F1E8] hover:bg-[#F1E5D8] dark:bg-[#211510] dark:hover:bg-[#38241A] text-[#A87242] dark:text-[#D5A476] text-[10px] font-extrabold transition-all"
                  >
                    <Plus className="w-3 h-3" />
                    افزودن گزینه
                  </button>
                )}
              </div>

              {/* Options: 3 columns */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {group.options.map((option, optionIdx) => (
                  <div
                    key={option.id}
                    className="min-w-0 flex items-center gap-2 p-2 rounded-xl bg-[#FFFCF8] dark:bg-[#211510] border border-[#EADDCF] dark:border-[#43291D]"
                  >
                    <span className="w-7 h-8 shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#F0DFCC] to-[#E4C9AC] dark:from-[#493322] dark:to-[#352219] border border-[#E2C8AA] dark:border-[#543725] text-[#805536] dark:text-[#D5A476] text-[10px] font-black">
                      {optionIdx + 1}
                    </span>

                    <input
                      type="text"
                      value={option.name}
                      maxLength={OPTION_NAME_LIMIT}
                      placeholder={`گزینه ${optionIdx + 1}`}
                      onChange={(event) =>
                        updateOptionName(
                          group.id,
                          option.id,
                          event.target.value
                        )
                      }
                      className="
                        min-w-0 flex-1 w-full h-8
                        bg-white dark:bg-[#1A110D]
                        border border-[#E6D5C2] dark:border-[#43291D]
                        rounded-lg px-2
                        text-[11px] font-medium
                        text-[#493326] dark:text-[#EAE0D5]
                        placeholder:text-[#B7A391] dark:placeholder:text-[#766052]
                        outline-none transition-all
                        hover:border-[#D2AD88] dark:hover:border-[#68452F]
                        focus:border-[#C68E58]
                        focus:ring-1 focus:ring-[#C68E58]/10
                      "
                    />

                    <button
                      type="button"
                      onClick={() =>
                        removeOption(group.id, option.id)
                      }
                      aria-label="حذف گزینه"
                      title="حذف گزینه"
                      className="w-7 h-8 shrink-0 flex items-center justify-center rounded-lg text-[#C45B54] hover:bg-[#FCEAE8] dark:hover:bg-[#3D211D] transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Empty Groups */}
      {groups.length === 0 && (
        <div className="min-h-[210px] flex flex-col items-center justify-center gap-3 p-6 text-center bg-white dark:bg-[#1A110D] border border-dashed border-[#DCC7B1] dark:border-[#543725] rounded-2xl">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#F3E8DA] dark:bg-[#352219] text-[#B47C4E]">
            <ListChecks className="w-7 h-7" />
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#5A3D2B] dark:text-[#E5D2C0]">
              هنوز گروه تنوعی ایجاد نشده است
            </p>

            <p className="text-xs text-[#8F7D6D] dark:text-[#A99585] mt-1.5">
              برای مثال می‌توانید گروه وزن یا نوع آسیاب ایجاد کنید.
            </p>
          </div>

          <button
            type="button"
            onClick={addGroup}
            className="mt-2 min-h-[42px] px-5 flex items-center justify-center gap-2 rounded-xl bg-[#C68E58] hover:bg-[#AE7748] text-white text-xs font-extrabold shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            ایجاد اولین گروه
          </button>
        </div>
      )}

      {/* Combination Limit */}
      {isCombinationLimitExceeded && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold">
          تعداد ترکیب‌های ممکن بیشتر از حد مجاز ۲۰۰ ترکیب است. برای ادامه، تعداد گزینه‌ها را کاهش دهید.
        </div>
      )}

      {/* Generated Variants */}
      {groups.length > 0 && (
        <section className="overflow-hidden rounded-2xl border border-[#E4D2BE] dark:border-[#43291D] bg-white dark:bg-[#1A110D]">
          <div className="p-4 sm:p-5 bg-[#FBF6EF] dark:bg-[#251811] border-b border-[#E8D9C8] dark:border-[#43291D]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#EEDCC7] dark:bg-[#493322] text-[#A87242] dark:text-[#D5A476]">
                    <Layers3 className="w-4 h-4" />
                  </div>

                  <h3 className="text-sm font-extrabold text-[#493426] dark:text-[#EAE0D5]">
                    قیمت‌گذاری ترکیب‌ها
                  </h3>
                </div>

                <p className="text-[10px] text-[#8F7D6D] dark:text-[#A99585] mt-2">
                  برای هر ترکیب، قیمت، موجودی و تخفیف مستقل تعیین کنید.
                </p>
              </div>

              <span className="px-3 py-1.5 rounded-lg bg-[#F0E2D1] dark:bg-[#38241A] text-[#94633D] dark:text-[#D5A476] text-[11px] font-black">
                {variants.length.toLocaleString("fa-IR")} از{" "}
                {MAX_GENERATED_VARIANTS.toLocaleString("fa-IR")} ترکیب
              </span>
            </div>
          </div>

          {variants.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-xs font-bold text-[#8F7D6D] dark:text-[#A99585]">
                برای تولید ترکیب‌ها، نام گروه‌ها و گزینه‌های آن‌ها را وارد کنید.
              </p>
            </div>
          ) : (
            <div className="p-3 sm:p-4 space-y-3">
              {variants.map((variant, index) => {
                const discountPercent =
                  getDiscountPercent(variant);

                const hasValidDiscount = discountPercent > 0;

                return (
                  <article
                    key={variant.id}
                    className={`rounded-xl border overflow-hidden transition-colors ${
                      variant.isActive
                        ? "border-[#E8D9C8] dark:border-[#43291D] bg-[#FFFCF8] dark:bg-[#211510]"
                        : "border-[#E4D9D4] dark:border-[#49312B] bg-[#F5F1EE] dark:bg-[#1D1714] opacity-75"
                    }`}
                  >
                    <div className="p-3 sm:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-7 h-7 shrink-0 rounded-lg bg-[#F0DFCC] dark:bg-[#493322] text-[#805536] dark:text-[#D5A476] flex items-center justify-center text-[10px] font-black">
                            {index + 1}
                          </span>

                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-[#493426] dark:text-[#EAE0D5] break-words">
                              {getVariantLabel(variant)}
                            </p>

                            <p className="text-[9px] text-[#9A8879] dark:text-[#A99585] mt-1">
                              ترکیب شماره{" "}
                              {(index + 1).toLocaleString("fa-IR")}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={variant.isActive}
                          onClick={() =>
                            updateVariant(variant.id, {
                              isActive: !variant.isActive,
                            })
                          }
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-[10px] font-extrabold transition-all ${
                            variant.isActive
                              ? "bg-[#EAF5EC] dark:bg-emerald-500/10 border-[#C9E2CE] dark:border-emerald-500/20 text-[#39804A] dark:text-emerald-400"
                              : "bg-[#F5E9E6] dark:bg-rose-500/10 border-[#E7D0CA] dark:border-rose-500/20 text-[#A65A50] dark:text-rose-400"
                          }`}
                        >
                          {variant.isActive ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Ban className="w-3.5 h-3.5" />
                          )}

                          {variant.isActive ? "فعال" : "غیرفعال"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                        <div>
                          <label className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#4A3022] dark:text-[#EAE0D5] mb-1.5">
                            <Wallet className="w-3 h-3 text-[#B47C4E]" />
                            قیمت اصلی (تومان)
                          </label>

                          <input
                            type="text"
                            dir="ltr"
                            disabled={!variant.isActive}
                            value={formatNumber(variant.price)}
                            placeholder="۰"
                            maxLength={25}
                            onChange={(event) =>
                              updateVariant(variant.id, {
                                price: normalizeNumber(
                                  event.target.value,
                                  1000000000000000
                                ),
                              })
                            }
                            className={`${compactInputClasses} !text-left`}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#4A3022] dark:text-[#EAE0D5] mb-1.5">
                            <Package className="w-3 h-3 text-[#B47C4E]" />
                            موجودی
                          </label>

                          <input
                            type="text"
                            dir="ltr"
                            disabled={!variant.isActive}
                            value={formatNumber(variant.stock)}
                            placeholder="۰"
                            maxLength={15}
                            onChange={(event) =>
                              updateVariant(variant.id, {
                                stock: normalizeNumber(
                                  event.target.value,
                                  1000000000
                                ),
                              })
                            }
                            className={`${compactInputClasses} !text-left`}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-extrabold text-[#4A3022] dark:text-[#EAE0D5] mb-1.5">
                            کد SKU
                          </label>

                          <input
                            type="text"
                            dir="ltr"
                            disabled={!variant.isActive}
                            value={variant.sku}
                            placeholder="مثلاً NC-001"
                            onChange={(event) =>
                              updateVariant(variant.id, {
                                sku: event.target.value,
                              })
                            }
                            className={`${compactInputClasses} !text-left`}
                          />
                        </div>

                        <div>
                          <label className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#963F3B] dark:text-rose-400 mb-1.5">
                            <Percent className="w-3 h-3" />
                            تخفیف این ترکیب
                          </label>

                          <button
                            type="button"
                            disabled={!variant.isActive}
                            role="switch"
                            aria-checked={variant.hasOffer}
                            onClick={() => toggleDiscount(variant)}
                            className={`w-full h-9 rounded-lg border flex items-center justify-between px-3 transition-all ${
                              variant.hasOffer
                                ? "bg-[#FCE9E5] dark:bg-rose-500/10 border-[#E8BDB5] dark:border-rose-500/25 text-[#963F3B] dark:text-rose-300"
                                : "bg-white dark:bg-[#1A110D] border-[#E6D5C2] dark:border-[#43291D] text-[#8F7D6D] dark:text-[#A99585]"
                            }`}
                          >
                            <span className="text-[10px] font-extrabold">
                              {variant.hasOffer
                                ? "تخفیف فعال است"
                                : "بدون تخفیف"}
                            </span>

                            <span
                              className={`w-8 h-[18px] rounded-full relative transition-colors ${
                                variant.hasOffer
                                  ? "bg-rose-500"
                                  : "bg-[#DCCFC0] dark:bg-[#493322]"
                              }`}
                            >
                              <span
                                className={`absolute top-[2px] w-3.5 h-3.5 rounded-full bg-white transition-all ${
                                  variant.hasOffer
                                    ? "right-[2px]"
                                    : "right-[18px]"
                                }`}
                              />
                            </span>
                          </button>
                        </div>
                      </div>

                      {variant.hasOffer && (
                        <div className="mt-3 p-2.5 sm:p-3 rounded-xl border border-[#E8BDB5] dark:border-rose-500/20 bg-[#FCE9E5] dark:bg-rose-500/[0.04]">
                          {/* Discount fields: 3 columns */}
                          <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            <div className="min-w-0">
                              <label className="flex items-center gap-1 text-[9px] sm:text-[10px] font-extrabold text-[#963F3B] dark:text-rose-400 mb-1.5">
                                <Percent className="w-3 h-3 shrink-0" />
                                درصد تخفیف
                              </label>

                              <div className="relative">
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  dir="ltr"
                                  disabled={!variant.isActive}
                                  value={discountPercent || ""}
                                  placeholder="۰"
                                  maxLength={2}
                                  onChange={(event) =>
                                    updateDiscountPercent(
                                      variant,
                                      normalizeNumber(
                                        event.target.value,
                                        99
                                      )
                                    )
                                  }
                                  className={`${discountInputClasses} !text-left !pr-2 !pl-6`}
                                />

                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#963F3B] dark:text-rose-500 pointer-events-none">
                                  ٪
                                </span>
                              </div>
                            </div>

                            <div className="min-w-0">
                              <label className="block text-[9px] sm:text-[10px] font-extrabold text-[#963F3B] dark:text-rose-400 mb-1.5 truncate">
                                قیمت با تخفیف
                              </label>

                              <input
                                type="text"
                                dir="ltr"
                                disabled={!variant.isActive}
                                value={formatNumber(
                                  variant.newPrice || 0
                                )}
                                placeholder="۰"
                                maxLength={25}
                                onChange={(event) =>
                                  updateVariant(variant.id, {
                                    newPrice: normalizeNumber(
                                      event.target.value,
                                      1000000000000000
                                    ),
                                  })
                                }
                                className={`${discountInputClasses} !text-left`}
                              />

                              {variant.newPrice > 0 &&
                                variant.price > 0 &&
                                variant.newPrice >= variant.price && (
                                  <p className="text-[8px] sm:text-[9px] text-rose-700 dark:text-rose-400 mt-1">
                                    قیمت باید کمتر باشد.
                                  </p>
                                )}
                            </div>

                            <div className="min-w-0">
                              <label className="flex items-center gap-1 text-[9px] sm:text-[10px] font-extrabold text-[#963F3B] dark:text-rose-400 mb-1.5 truncate">
                                <Clock className="w-3 h-3 shrink-0" />
                                پایان تخفیف
                              </label>

                              <DatePicker
                                value={variant.offerEndDate || ""}
                                disabled={!variant.isActive}
                                onChange={(date) =>
                                  updateVariant(variant.id, {
                                    offerEndDate: date
                                      ? date.format(
                                          "YYYY/MM/DD HH:mm:ss"
                                        )
                                      : undefined,
                                  })
                                }
                                calendar={persian}
                                locale={persian_fa}
                                className="custom-calendar"
                                format="YYYY/MM/DD - HH:mm:ss"
                                plugins={[
                                  <TimePicker
                                    position="bottom"
                                    key="time-picker"
                                  />,
                                ]}
                                containerClassName="w-full"
                                inputClass={`${discountInputClasses} !text-left !px-1.5`}
                                placeholder="تاریخ و ساعت"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {variant.isActive && (
                        <div className="mt-3 pt-3 border-t border-[#EADDCF] dark:border-[#43291D] flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-bold text-[#8F7D6D] dark:text-[#A99585]">
                            قیمت نهایی این ترکیب
                          </span>

                          <div className="flex items-center gap-2">
                            {hasValidDiscount && (
                              <span className="text-[10px] text-[#A18D7B] line-through">
                                {variant.price.toLocaleString("fa-IR")}
                              </span>
                            )}

                            <span className="text-sm font-black text-[#A87242] dark:text-[#D5A476] tabular-nums">
                              {getFinalPrice(variant).toLocaleString("fa-IR")}
                            </span>

                            <span className="text-[9px] text-[#8F7D6D] dark:text-[#A99585]">
                              تومان
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Minimum Product Price */}
      {cheapestVariant && (
        <div className="relative overflow-hidden p-4 rounded-2xl bg-gradient-to-br from-[#FFFCF7] via-[#F8F0E6] to-[#F1E4D4] dark:from-[#2B1D14] dark:via-[#251811] dark:to-[#21160F] border border-[#E6D4BE] dark:border-[#493322] shadow-sm">
          <div className="absolute -left-8 -top-10 w-32 h-32 rounded-full bg-[#C68E58]/10 blur-2xl pointer-events-none" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 shrink-0 rounded-lg bg-[#EEDCC7] dark:bg-[#493322] flex items-center justify-center text-[#A87242] dark:text-[#D5A476]">
                  <Wallet className="w-4 h-4" />
                </div>

                <p className="text-xs font-extrabold text-[#5A3D2B] dark:text-[#E5D2C0]">
                  کمترین قیمت نهایی محصول
                </p>
              </div>

              <p className="text-[10px] text-[#8F7D6D] dark:text-[#A99585] mt-2">
                {cheapestVariant.combo} · ارزان‌ترین ترکیب فعال
              </p>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              {getDiscountPercent(cheapestVariant) > 0 && (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#FCE7E5] dark:bg-rose-500/10 border border-[#F1CFCA] dark:border-rose-500/20 text-[#B84F49] dark:text-rose-400 text-[10px] font-extrabold">
                    <Percent className="w-3 h-3" />
                    {getDiscountPercent(
                      cheapestVariant
                    ).toLocaleString("fa-IR")}
                    ٪ تخفیف
                  </span>

                  <span className="text-xs font-semibold text-[#A18D7B] dark:text-[#927C6A] line-through">
                    {cheapestVariant.price.toLocaleString("fa-IR")}
                  </span>
                </div>
              )}

              <div className="flex items-baseline gap-1.5">
                <p className="text-xl font-black text-[#A87242] dark:text-[#D5A476] tabular-nums">
                  {minimumPrice.toLocaleString("fa-IR")}
                </p>

                <span className="text-[10px] font-semibold text-[#8F7D6D] dark:text-[#A99585]">
                  تومان
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {groups.length >= MAX_OPTION_GROUPS && (
        <p className="text-[11px] font-medium text-[#8F7D6D] dark:text-[#A99585] text-center">
          حداکثر تعداد گروه‌های تنوع ({MAX_OPTION_GROUPS}) ایجاد شده است.
        </p>
      )}

      <p className="text-[10px] text-[#9A8879] dark:text-[#A99585] text-center">
        حداکثر ۴ گروه، ۶ گزینه برای هر گروه و ۲۰۰ ترکیب قابل ایجاد است.
        با تغییر گروه‌ها و گزینه‌ها، ترکیب‌های قبلی در صورت یکسان‌بودن انتخاب‌ها اطلاعات قیمت‌گذاری خود را حفظ می‌کنند.
      </p>
    </div>
  );
}
