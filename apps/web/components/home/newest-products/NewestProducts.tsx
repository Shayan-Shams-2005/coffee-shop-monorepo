
import { ProductCarousel } from "../../ui/ProductCarousel";
import { NewestProductCard, type ProductDto } from "./NewestProductCard";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5103";

function extractProducts(data: any): ProductDto[] {
  if (Array.isArray(data)) {
    return data;
  }

  const possibleArrays = [
    data?.data,
    data?.items,
    data?.products,
    data?.result,
    data?.data?.items,
    data?.data?.products,
    data?.result?.items,
  ];

  return possibleArrays.find(Array.isArray) ?? [];
}

async function fetchProducts(): Promise<ProductDto[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/Product/GetAll`, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        "Failed to fetch products:",
        response.status,
        response.statusText
      );
      return [];
    }

    const data = await response.json();

    console.log("NewestProducts API Response:", data);

    const products = extractProducts(data);

    if (products.length === 0) {
      console.warn("No products found in API response.");
      return [];
    }

    return [...products].reverse().slice(0, 20);
  } catch (error) {
    console.error("NewestProducts API Error:", error);
    return [];
  }
}

export async function NewestProducts() {
  const newestProducts = await fetchProducts();

  if (newestProducts.length === 0) {
    return null;
  }

  return (
    <ProductCarousel
      title="جدیدترین محصولات"
      viewAllLink="/shop?sort=newest"
    >
      {newestProducts.map((product) => (
        <NewestProductCard
          key={product.productId}
          product={product}
        />
      ))}
    </ProductCarousel>
  );
}
