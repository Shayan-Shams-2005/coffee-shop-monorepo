
import { Hero } from "../../components/home/Hero";
import { QuickLinks } from "../../components/home/QuickLinks";
import { SpecialOffers } from "../../components/home/special-offers/SpecialOffers";
import { AdBanners } from "../../components/home/AdBanners";
import { CategoryGrid } from "../../components/category/CategoryGrid";
import { NewestProducts } from "../../components/home/newest-products/NewestProducts";
import { Bestsellers } from "../../components/home/best-sellers/BestSellers";
import { PopularBrands } from "../../components/brands/PopularBrands";
import { LatestBlogs } from "../../components/home/LatestBlogs";

import {
  promoBanners4,
  promoBanners2,
  promoBanners3,
} from "../../lib/mock/home-data";

export default function Home() {
  return (
    <main className="flex w-full min-w-0 flex-col items-center">
      {/* Hero - Full viewport width */}
      <section className="w-full min-w-0">
        <Hero />
      </section>

      {/* Main content */}
      <div className="mx-auto w-full min-w-0 max-w-[1440px] px-3 pb-12 sm:px-4 sm:pb-16 md:px-6 lg:px-8 lg:pb-20">
        <div className="flex w-full min-w-0 flex-col">
          <QuickLinks />

          <SpecialOffers />

          <AdBanners banners={promoBanners4} />

          <CategoryGrid />

          <NewestProducts />

          <AdBanners banners={promoBanners2} />

          <Bestsellers />

          <PopularBrands />

          <AdBanners banners={promoBanners3} />

          <LatestBlogs />
        </div>
      </div>
    </main>
  );
}
