
import { specialOffersData } from "../../../lib/mock/products";
import { SpecialOffersCarousel } from "./SpecialOffersCarousel";
import { SpecialOfferCard } from "./SpecialOfferCard";

// فقط ۲۰ محصول اول برای نمایش در اسلایدر
const offers = specialOffersData.slice(0, 20);

export function SpecialOffers() {
  return (
    <SpecialOffersCarousel>
      {offers.map((product, index) => (
        <SpecialOfferCard
          key={product.id}
          product={product}
          index={index}
        />
      ))}
    </SpecialOffersCarousel>
  );
}
