
"use client";

interface FilterPriceProps {
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  MIN_ALLOWED_PRICE?: number;
  MAX_ALLOWED_PRICE: number;
}

const toFarsiNumber = (num: number | string | undefined | null) => {
  if (num === undefined || num === null || Number.isNaN(Number(num))) return "۰";

  const str = num.toString();

  if (str === "NaN" || str === "") return "۰";

  const farsiDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  return str.replace(/\d/g, (x) => farsiDigits[parseInt(x)] || x);
};

export function FilterPrice({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  MIN_ALLOWED_PRICE = 0,
  MAX_ALLOWED_PRICE,
}: FilterPriceProps) {
  const handlePriceChange = (
    setter: (val: string) => void,
    value: string
  ) => {
    let englishValue = value.replace(/[۰-۹]/g, (w) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(w))
    );

    let numericValue = englishValue.replace(/\D/g, "");

    if (numericValue.length > 16) {
      numericValue = numericValue.slice(0, 16);
    }

    setter(numericValue);
  };

  const currentMin =
    minPrice === "" ? MIN_ALLOWED_PRICE : Number(minPrice);

  const currentMax =
    maxPrice === "" ? MAX_ALLOWED_PRICE : Number(maxPrice);

  const step = 10000;

  const visualMin = Math.max(
    MIN_ALLOWED_PRICE,
    Math.min(currentMin, MAX_ALLOWED_PRICE)
  );

  const visualMax = Math.max(
    visualMin,
    Math.min(currentMax, MAX_ALLOWED_PRICE)
  );

  const rangeDiff = Math.max(
    MAX_ALLOWED_PRICE - MIN_ALLOWED_PRICE,
    1
  );

  const thumbStyles =
    "absolute w-full -top-1.5 appearance-none bg-transparent pointer-events-none cursor-pointer " +
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-[#A96F43] hover:[&::-webkit-slider-thumb]:bg-[#8D5935] dark:[&::-webkit-slider-thumb]:bg-[#C68E58] dark:hover:[&::-webkit-slider-thumb]:bg-[#D9A575] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white dark:[&::-webkit-slider-thumb]:border-[#1A110F] " +
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:bg-[#A96F43] hover:[&::-moz-range-thumb]:bg-[#8D5935] dark:[&::-moz-range-thumb]:bg-[#C68E58] dark:hover:[&::-moz-range-thumb]:bg-[#D9A575] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white dark:[&::-moz-range-thumb]:border-[#1A110F]";

  return (
    <div className="flex flex-col gap-6 px-1 py-1">

      {/* Price Inputs */}
      <div className="flex flex-col gap-4">

        {/* Minimum Price */}
        <div className="
          flex items-center
          min-h-[48px]
          px-3
          rounded-xl
          border border-[#E8D8C8]
          dark:border-[#493127]
          bg-[#FFFCF9]
          dark:bg-[#231713]
          focus-within:border-[#B98254]
          dark:focus-within:border-[#C68E58]
          focus-within:ring-2
          focus-within:ring-[#C68E58]/15
          transition-all
        ">
          <span className="
            text-[12px]
            font-bold
            text-[#806B5A]
            dark:text-[#A99585]
            shrink-0
          ">
            از
          </span>

          <input
            type="text"
            dir="ltr"
            placeholder={toFarsiNumber(
              MIN_ALLOWED_PRICE.toLocaleString("en-US")
            )}
            value={
              minPrice
                ? toFarsiNumber(Number(minPrice).toLocaleString("en-US"))
                : ""
            }
            onChange={(e) =>
              handlePriceChange(setMinPrice, e.target.value)
            }
            style={{ textAlign: "left", direction: "ltr" }}
            className="
              flex-1
              min-w-0
              !text-left
              font-extrabold
              text-[15px]
              text-[#342318]
              dark:text-[#FFF8F0]
              placeholder:text-[#B5A394]
              dark:placeholder:text-[#806D60]
              bg-transparent
              outline-none
              px-3
              transition-colors
            "
          />

          <span className="
            text-[10px]
            font-bold
            text-[#A18B79]
            dark:text-[#8F796B]
            shrink-0
          ">
            تومان
          </span>
        </div>

        {/* Maximum Price */}
        <div className="
          flex items-center
          min-h-[48px]
          px-3
          rounded-xl
          border border-[#E8D8C8]
          dark:border-[#493127]
          bg-[#FFFCF9]
          dark:bg-[#231713]
          focus-within:border-[#B98254]
          dark:focus-within:border-[#C68E58]
          focus-within:ring-2
          focus-within:ring-[#C68E58]/15
          transition-all
        ">
          <span className="
            text-[12px]
            font-bold
            text-[#806B5A]
            dark:text-[#A99585]
            shrink-0
          ">
            تا
          </span>

          <input
            type="text"
            dir="ltr"
            placeholder={toFarsiNumber(
              MAX_ALLOWED_PRICE.toLocaleString("en-US")
            )}
            value={
              maxPrice
                ? toFarsiNumber(Number(maxPrice).toLocaleString("en-US"))
                : ""
            }
            onChange={(e) =>
              handlePriceChange(setMaxPrice, e.target.value)
            }
            style={{ textAlign: "left", direction: "ltr" }}
            className="
              flex-1
              min-w-0
              !text-left
              font-extrabold
              text-[15px]
              text-[#342318]
              dark:text-[#FFF8F0]
              placeholder:text-[#B5A394]
              dark:placeholder:text-[#806D60]
              bg-transparent
              outline-none
              px-3
              transition-colors
            "
          />

          <span className="
            text-[10px]
            font-bold
            text-[#A18B79]
            dark:text-[#8F796B]
            shrink-0
          ">
            تومان
          </span>
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="px-2 pt-3 pb-3">

        <div
          className="
            relative
            h-1.5
            bg-[#F0E7DE]
            dark:bg-[#302019]
            rounded-full
          "
          dir="ltr"
        >
          <div
            className="
              absolute
              h-full
              bg-[#A96F43]
              dark:bg-[#C68E58]
              rounded-full
              transition-colors
            "
            style={{
              left: `${
                ((visualMin - MIN_ALLOWED_PRICE) / rangeDiff) * 100
              }%`,
              right: `${
                100 -
                ((visualMax - MIN_ALLOWED_PRICE) / rangeDiff) * 100
              }%`,
            }}
          />

          <input
            type="range"
            min={MIN_ALLOWED_PRICE}
            max={MAX_ALLOWED_PRICE}
            step={step}
            value={visualMin}
            onChange={(e) => {
              const val = Math.min(
                Number(e.target.value),
                currentMax - step
              );

              setMinPrice(val.toString());
            }}
            className={`${thumbStyles} z-10`}
          />

          <input
            type="range"
            min={MIN_ALLOWED_PRICE}
            max={MAX_ALLOWED_PRICE}
            step={step}
            value={visualMax}
            onChange={(e) => {
              const val = Math.max(
                Number(e.target.value),
                currentMin + step
              );

              setMaxPrice(val.toString());
            }}
            className={`${thumbStyles} z-20`}
          />
        </div>

        {/* Selected Range */}
        <div
          className="
            flex items-center
            justify-between
            mt-4
            text-[10px]
            font-bold
            text-[#806B5A]
            dark:text-[#C5B2A3]
          "
          dir="ltr"
        >
          <span dir="rtl">
            {toFarsiNumber(currentMin.toLocaleString("en-US"))} تومان
          </span>

          <span className="
            flex-1
            border-b
            border-dashed
            border-[#DCC9B7]
            dark:border-[#493127]
            mx-2
            mb-1
          " />

          <span dir="rtl">
            {toFarsiNumber(currentMax.toLocaleString("en-US"))} تومان
          </span>
        </div>
      </div>
    </div>
  );
}
