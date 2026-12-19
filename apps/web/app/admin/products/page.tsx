
"use client";

import {
  useState,
  useRef,
  useEffect,
  Suspense,
} from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Filter } from "lucide-react";

import { FilterSideBar } from "../../../components/filters/FilterSideBar";
import { SortBar } from "../../../components/sort/SortBar";

import { SortType, Product } from "./types";
import { sanitizeNameForFilter, ADMIN_SORT_OPTIONS } from "./constants";
import { ProductsHeader } from "./components/ProductsHeader";
import { ProductTable } from "./components/ProductTable";
import { MobileFilterDrawer } from "./components/MobileFilterDrawer";
import { ProductApi, CategoryApi, BrandApi } from "./api";

// ============================================================================
// Data Mapping
// ============================================================================

const mapApiProductToClient = (p: any, index: number): Product => {
  let rawImageStr = "";

  if (Array.isArray(p.images) && p.images.length > 0) {
    const mainImg =
      p.images.find(
        (img: any) => img.isMain === true || img.IsMain === true
      ) || p.images[0];

    rawImageStr = mainImg.imageUrl || mainImg.ImageUrl || "";
  }

  const priceVal = Number(
    p.initialPrice ||
      p.InitialPrice ||
      p.originalPrice ||
      p.OriginalPrice ||
      p.price ||
      p.Price ||
      p.basePrice ||
      0
  );

  const salePriceVal = Number(
    p.salePrice || p.SalePrice || p.newPrice || p.NewPrice || 0
  );

  return {
    ...p,
    id: p.productId || p.id || index,
    name: p.productName || p.ProductName || p.name || "محصول بدون نام",
    category:
      p.categoryName ||
      p.CategoryName ||
      (p.categoryId ? p.categoryId.toString() : "نامشخص"),
    brand:
      p.brandName ||
      p.BrandName ||
      (p.brandId ? p.brandId.toString() : "نامشخص"),
    price: priceVal,
    newPrice: salePriceVal > 0 ? salePriceVal : null,
    hasOffer: p.hasOffer ?? p.HasOffer ?? (salePriceVal > 0),
    stock: p.stockQuantity ?? p.StockQuantity ?? p.stock ?? p.Stock ?? 0,
    salesVolume:
      p.soldQuantity ?? p.SoldQuantity ?? p.salesVolume ?? p.SalesVolume ?? 0,
    views:
      p.views ??
      p.Views ??
      p.viewCount ??
      p.ViewCount ??
      p.totalViews ??
      p.TotalViews ??
      0,
    offerEndDate: p.offerEndDate || p.OfferEndDate || null,
    image: ProductApi.getImageUrl(rawImageStr),
  };
};

// ============================================================================
// Sticky Configuration
// ============================================================================

const STICKY_TOP = 96;
const PRODUCTS_TOP_GAP = 44;
const PRODUCTS_BOTTOM_GAP = 24;

function ProductsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = sanitizeNameForFilter(
    searchParams.get("category")
  );

  const initialBrand = sanitizeNameForFilter(
    searchParams.get("brand")
  );

  // ==========================================================================
  // Refs and Sticky State
  // ==========================================================================

  const observerTarget = useRef<HTMLDivElement>(null);
  const sortBarRef = useRef<HTMLDivElement>(null);
  const productsScrollRef = useRef<HTMLDivElement>(null);
  const filterSidebarRef = useRef<HTMLDivElement>(null);

  const isSortBarStickyRef = useRef(false);

  const [isSortBarSticky, setIsSortBarSticky] = useState(false);
  const [sortBarHeight, setSortBarHeight] = useState(120);

  // ==========================================================================
  // Pagination
  // ==========================================================================

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isFetchingNextPage, setIsFetchingNextPage] = useState(false);

  const PAGE_SIZE = 24;

  const [totalProductsCount, setTotalProductsCount] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);

  // ==========================================================================
  // Filters
  // ==========================================================================

  const [rawCategories, setRawCategories] = useState<any[]>([]);
  const [rawBrands, setRawBrands] = useState<any[]>([]);

  const [availableCategories, setAvailableCategories] = useState<string[]>([]);
  const [availableBrands, setAvailableBrands] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isFiltersLoaded, setIsFiltersLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrand ? [initialBrand] : []
  );

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [debouncedMinPrice, setDebouncedMinPrice] = useState("");
  const [debouncedMaxPrice, setDebouncedMaxPrice] = useState("");

  const [activeSort, setActiveSort] = useState<SortType>("newest");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // ==========================================================================
  // Detect SortBar Sticky State and Height
  // ==========================================================================

  useEffect(() => {
    const sortBar = sortBarRef.current;

    if (!sortBar) return;

    const updateStickyState = () => {
      const rect = sortBar.getBoundingClientRect();

      const sticky =
        rect.top <= STICKY_TOP + 1 &&
        rect.bottom > STICKY_TOP + 1;

      if (sticky !== isSortBarStickyRef.current) {
        isSortBarStickyRef.current = sticky;
        setIsSortBarSticky(sticky);
      }

      const height = sortBar.offsetHeight;

      if (height > 0) {
        setSortBarHeight((previous) =>
          previous !== height ? height : previous
        );
      }
    };

    updateStickyState();

    window.addEventListener("scroll", updateStickyState, {
      passive: true,
    });

    window.addEventListener("resize", updateStickyState);

    const resizeObserver = new ResizeObserver(updateStickyState);
    resizeObserver.observe(sortBar);

    return () => {
      window.removeEventListener("scroll", updateStickyState);
      window.removeEventListener("resize", updateStickyState);
      resizeObserver.disconnect();
    };
  }, []);

  // ==========================================================================
  // Smart Scroll Control: Filters + Products
  // ==========================================================================

  useEffect(() => {
    const transferScrollToPage = (event: WheelEvent) => {
      if (!event.cancelable) return;

      event.preventDefault();

      window.scrollBy({
        top: event.deltaY,
        left: 0,
        behavior: "auto",
      });
    };

    const handleWheel = (event: WheelEvent) => {
      const target = event.target;

      // ----------------------------------------------------------------------
      // Filter Sidebar Scroll
      // ----------------------------------------------------------------------

      const filterSidebar = filterSidebarRef.current;

      if (
        filterSidebar &&
        target instanceof Node &&
        filterSidebar.contains(target)
      ) {
        let scrollElement: HTMLElement | null =
          target instanceof HTMLElement
            ? target
            : target.parentElement;

        // پیدا کردن نزدیک‌ترین عنصر اسکرول‌پذیر
        while (
          scrollElement &&
          scrollElement !== filterSidebar &&
          scrollElement.scrollHeight <=
            scrollElement.clientHeight + 1
        ) {
          scrollElement = scrollElement.parentElement;
        }

        // اگر هیچ اسکرول داخلی وجود نداشت،
        // اسکرول به صفحه اصلی منتقل شود.
        if (
          !scrollElement ||
          scrollElement.scrollHeight <=
            scrollElement.clientHeight + 1
        ) {
          transferScrollToPage(event);
          return;
        }

        const atTop = scrollElement.scrollTop <= 1;

        const atBottom =
          scrollElement.scrollTop +
            scrollElement.clientHeight >=
          scrollElement.scrollHeight - 1;

        // ابتدای فیلترها و حرکت رو به بالا
        if (event.deltaY < 0 && atTop) {
          transferScrollToPage(event);
          return;
        }

        // انتهای فیلترها و حرکت رو به پایین
        if (event.deltaY > 0 && atBottom) {
          transferScrollToPage(event);
          return;
        }

        return;
      }

      // ----------------------------------------------------------------------
      // Product List Scroll
      // ----------------------------------------------------------------------

      if (!isSortBarStickyRef.current) return;

      const productsContainer = productsScrollRef.current;

      if (!productsContainer) return;

      const isInsideProducts =
        target instanceof Node &&
        productsContainer.contains(target);

      // خارج از محصولات، اسکرول صفحه اصلی آزاد است.
      if (!isInsideProducts) return;

      const scrollTop = productsContainer.scrollTop;

      const maxScroll = Math.max(
        0,
        productsContainer.scrollHeight -
          productsContainer.clientHeight
      );

      // ابتدای محصولات: انتقال اسکرول رو به بالا به صفحه اصلی
      if (event.deltaY < 0 && scrollTop <= 1) {
        transferScrollToPage(event);
        return;
      }

      // انتهای محصولات: جلوگیری از اسکرول رو به پایین صفحه
      if (
        event.deltaY > 0 &&
        scrollTop >= maxScroll - 1
      ) {
        if (event.cancelable) {
          event.preventDefault();
        }

        return;
      }
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
      capture: true,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel, true);
    };
  }, []);

  // ==========================================================================
  // Fetch Categories and Brands
  // ==========================================================================

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [categoriesData, brandsData] = await Promise.all([
          CategoryApi.getAll().catch(() => ({ items: [] })),
          BrandApi.getAll().catch(() => ({ items: [] })),
        ]);

        const catList = Array.isArray(categoriesData)
          ? categoriesData
          : categoriesData.items || [];

        const brandList = Array.isArray(brandsData)
          ? brandsData
          : brandsData.items || [];

        setRawCategories(catList);
        setRawBrands(brandList);

        setAvailableCategories(
          catList.map((c: any) => c.categoryName || c.name || "")
        );

        setAvailableBrands(
          brandList.map((b: any) => b.brandName || b.name || "")
        );

        setIsFiltersLoaded(true);
      } catch (err) {
        console.error(err);
        setIsFiltersLoaded(true);
      }
    };

    fetchFilters();
  }, []);

  // ==========================================================================
  // Debouncing
  // ==========================================================================

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setDebouncedMinPrice(minPrice);
      setDebouncedMaxPrice(maxPrice);
    }, 600);

    return () => clearTimeout(timerId);
  }, [searchQuery, minPrice, maxPrice]);

  // ==========================================================================
  // Reset Pagination on Filter Changes
  // ==========================================================================

  useEffect(() => {
    setPage(1);
  }, [
    debouncedSearch,
    debouncedMinPrice,
    debouncedMaxPrice,
    activeSort,
    selectedCategories,
    selectedBrands,
  ]);

  // ==========================================================================
  // Sort Parameters
  // ==========================================================================

  const getSortParams = (sort: SortType) => {
    switch (sort) {
      case "cheapest":
        return { sortBy: "price", sortOrder: "asc" };

      case "expensive":
        return { sortBy: "price", sortOrder: "desc" };

      case "newest":
      default:
        return { sortBy: "relevance", sortOrder: "desc" };
    }
  };

  // ==========================================================================
  // Fetch Products
  // ==========================================================================

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      if (!isFiltersLoaded) return;

      try {
        if (page === 1) setIsLoading(true);
        else setIsFetchingNextPage(true);

        setError(null);

        const { sortBy, sortOrder } = getSortParams(activeSort);

        let categoryId = undefined;

        if (selectedCategories.length > 0 && rawCategories.length > 0) {
          const cat = rawCategories.find(
            (c) => (c.categoryName || c.name) === selectedCategories[0]
          );

          if (cat) categoryId = Number(cat.categoryId || cat.id);
        }

        let brandId = undefined;

        if (selectedBrands.length > 0 && rawBrands.length > 0) {
          const brand = rawBrands.find(
            (b) => (b.brandName || b.name) === selectedBrands[0]
          );

          if (brand) brandId = Number(brand.brandId || brand.id);
        }

        const data = await ProductApi.search({
          search: debouncedSearch,
          minPrice: debouncedMinPrice
            ? Number(debouncedMinPrice)
            : undefined,
          maxPrice: debouncedMaxPrice
            ? Number(debouncedMaxPrice)
            : undefined,
          sortBy,
          sortOrder,
          categoryId:
            categoryId && !isNaN(categoryId) ? categoryId : undefined,
          brandId: brandId && !isNaN(brandId) ? brandId : undefined,
          page,
          pageSize: PAGE_SIZE,
        });

        if (ignore) return;

        const rawArray = Array.isArray(data)
          ? data
          : data?.items || data?.Items || data?.data || [];

        setTotalProductsCount(
          data?.totalCount || data?.TotalCount || rawArray.length
        );

        const mappedProducts = rawArray.map((p: any, index: number) =>
          mapApiProductToClient(p, index)
        );

        if (page === 1) {
          setProducts(mappedProducts);

          if (productsScrollRef.current) {
            productsScrollRef.current.scrollTop = 0;
          }
        } else {
          setProducts((prev) => [...prev, ...mappedProducts]);
        }

        setHasMore(rawArray.length === PAGE_SIZE);
      } catch (err: any) {
        if (!ignore) {
          if (err.message === "SESSION_EXPIRED") {
            alert("نشست شما منقضی شده است. لطفاً مجدداً وارد شوید.");
            router.push("/login");
          } else {
            setError("خطا در برقراری ارتباط با سرور");
          }

          if (page === 1) setProducts([]);
          setHasMore(false);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
          setIsFetchingNextPage(false);
        }
      }
    };

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, [
    page,
    isFiltersLoaded,
    debouncedSearch,
    debouncedMinPrice,
    debouncedMaxPrice,
    activeSort,
    selectedCategories,
    selectedBrands,
    rawCategories,
    rawBrands,
    router,
  ]);

  // ==========================================================================
  // Infinite Scroll
  // ==========================================================================

  useEffect(() => {
    const root = productsScrollRef.current;
    const target = observerTarget.current;

    if (!root || !target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0]?.isIntersecting &&
          hasMore &&
          !isLoading &&
          !isFetchingNextPage
        ) {
          setPage((currentPage) => currentPage + 1);
        }
      },
      {
        root,
        threshold: 0.1,
        rootMargin: "0px 0px 350px 0px",
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, isLoading, isFetchingNextPage]);

  // ==========================================================================
  // Filter Handlers
  // ==========================================================================

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );

    setPage(1);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );

    setPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedBrands([]);
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setPage(1);

    router.replace("/admin/products", { scroll: false });
  };

  // ==========================================================================
  // Delete Product
  // ==========================================================================

  const handleDeleteProduct = async (id: number) => {
    if (confirm("آیا از حذف این محصول اطمینان دارید؟")) {
      try {
        await ProductApi.delete(id);

        setProducts((prev) => prev.filter((p) => p.id !== id));
        setTotalProductsCount((prev) => Math.max(0, prev - 1));

        alert("محصول با موفقیت حذف شد.");
      } catch (err: any) {
        if (err.message === "SESSION_EXPIRED") {
          router.push("/login");
        } else {
          alert("حذف محصول با خطا مواجه شد.");
        }
      }
    }
  };

  // ==========================================================================
  // Filter Sidebar
  // ==========================================================================

  const FilterComponent = (
    <FilterSideBar
      availableCategories={availableCategories.filter(Boolean)}
      availableBrands={availableBrands.filter(Boolean)}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      selectedCategories={selectedCategories}
      toggleCategory={toggleCategory}
      selectedBrands={selectedBrands}
      toggleBrand={toggleBrand}
      minPrice={minPrice}
      setMinPrice={setMinPrice}
      maxPrice={maxPrice}
      setMaxPrice={setMaxPrice}
      MAX_ALLOWED_PRICE={50000000}
      isCategoryOpen={!!initialCategory}
      isBrandOpen={!!initialBrand}
    />
  );

  // ==========================================================================
  // Render
  // ==========================================================================

  return (
    <main
      dir="rtl"
      className="w-full min-h-0 pb-10 text-[#4A3022] dark:text-[#EAE0D5]"
    >
      <div className="mx-auto w-full max-w-none px-3 sm:px-4 xl:px-5 2xl:px-7 pt-8 md:pt-12 pb-0 animate-in fade-in duration-500">
        <ProductsHeader />

        <div className="flex flex-col lg:flex-row gap-4 xl:gap-5 items-start">
          {/* Desktop Filter Sidebar */}
          <div
            ref={filterSidebarRef}
            className="hidden lg:block w-[230px] xl:w-[250px] 2xl:w-[270px] shrink-0 self-start sticky top-[96px] h-fit [&>aside]:!static"
          >
            {FilterComponent}
          </div>

          {/* Products Content */}
          <main className="relative isolate flex-1 w-full min-w-0">
            <SortBar
              stickyRef={sortBarRef}
              stickyTop="96px"
              activeSort={activeSort}
              onSortChange={(sort) => setActiveSort(sort as SortType)}
              productCount={totalProductsCount}
              options={ADMIN_SORT_OPTIONS}
            >
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex-1 flex items-center justify-center gap-2 h-9 bg-white dark:bg-[#1A110F] border border-[#E3C3A4] dark:border-[#3A221C] text-[#C68E58] dark:text-[#EAE0D5] hover:bg-[#FCF9F5] dark:hover:bg-[#2C1A14] dark:hover:border-[#C68E58] dark:hover:text-[#FFD7BA] rounded-xl text-xs font-bold shadow-sm transition-colors"
              >
                <Filter className="w-4 h-4" />
                فیلترها
              </button>
            </SortBar>

            {/* Products Scroll Area */}
            <div
              ref={productsScrollRef}
              className="
                w-full min-w-0
                rounded-[24px]
                scrollbar-thin
                scrollbar-thumb-[#C68E58]/40
                scrollbar-track-transparent
              "
              style={{
                height: `calc(100dvh - ${
                  STICKY_TOP +
                  sortBarHeight +
                  PRODUCTS_TOP_GAP +
                  PRODUCTS_BOTTOM_GAP
                }px)`,
                minHeight: "280px",
                overflowY: "auto",
                overflowX: "hidden",
                scrollbarGutter: "stable",
                overscrollBehaviorY: isSortBarSticky
                  ? "contain"
                  : "auto",
              }}
            >
              {isLoading && page === 1 ? (
                <div className="flex justify-center items-center h-64 text-[#8C7A6B] font-bold">
                  در حال دریافت اطلاعات...
                </div>
              ) : error && page === 1 ? (
                <div className="flex justify-center items-center h-64 text-rose-500 font-bold">
                  {error}
                </div>
              ) : (
                <>
                  <ProductTable
                    products={products}
                    onDelete={handleDeleteProduct}
                    onResetFilters={handleResetFilters}
                  />

                  <div
                    ref={observerTarget}
                    className="w-full h-24 mt-4 flex flex-col items-center justify-center"
                  >
                    {isFetchingNextPage && (
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-6 h-6 border-2 border-[#C68E58] border-t-transparent rounded-full animate-spin"></div>

                        <span className="text-xs font-bold text-[#8C7A6B] dark:text-[#A1A1A1]">
                          بارگذاری ادامه لیست...
                        </span>
                      </div>
                    )}

                    {!hasMore && products.length > 0 && !isLoading && (
                      <span className="text-xs font-bold text-[#8C7A6B] dark:text-[#6A5A4F] mt-4">
                        پایان لیست محصولات
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          </main>
        </div>

        <MobileFilterDrawer
          isOpen={isMobileFilterOpen}
          onClose={() => setIsMobileFilterOpen(false)}
          resultCount={totalProductsCount}
        >
          {FilterComponent}
        </MobileFilterDrawer>
      </div>
    </main>
  );
}

// ============================================================================
// Page
// ============================================================================

export default function AdminProductsPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#FCF9F5] dark:bg-[#1A1412]">
        <div className="w-8 h-8 border-4 border-[#C68E58] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-screen flex items-center justify-center bg-[#FCF9F5] dark:bg-[#1A1412]">
          <div className="w-8 h-8 border-4 border-[#C68E58] border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
