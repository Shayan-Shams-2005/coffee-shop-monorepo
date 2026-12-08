
import type { RevenuePeriod } from "./revenueMockData";

export type RevenueBreakdownType =
  | "categories"
  | "brands"
  | "products";

export interface RevenueBreakdownItem {
  id: string;
  name: string;
  percentage: number;
  color: string;
}

export interface RevenueBreakdownData {
  categories: RevenueBreakdownItem[];
  brands: RevenueBreakdownItem[];
  products: RevenueBreakdownItem[];
  remainingLabels: {
    categories: string;
    brands: string;
    products: string;
  };
}

const CATEGORY_DATA: Record<RevenuePeriod, RevenueBreakdownItem[]> = {
  week: [
    {
      id: "coffee",
      name: "قهوه و دانه قهوه",
      percentage: 32,
      color: "#A87954",
    },
    {
      id: "equipment",
      name: "تجهیزات دم‌آوری",
      percentage: 22,
      color: "#D6A66F",
    },
    {
      id: "accessories",
      name: "لوازم جانبی",
      percentage: 13,
      color: "#718C78",
    },
    {
      id: "cups",
      name: "ماگ و فنجان",
      percentage: 8,
      color: "#B58D9B",
    },
  ],

  month: [
    {
      id: "coffee",
      name: "قهوه و دانه قهوه",
      percentage: 34,
      color: "#A87954",
    },
    {
      id: "equipment",
      name: "تجهیزات دم‌آوری",
      percentage: 21,
      color: "#D6A66F",
    },
    {
      id: "accessories",
      name: "لوازم جانبی",
      percentage: 12,
      color: "#718C78",
    },
    {
      id: "cups",
      name: "ماگ و فنجان",
      percentage: 8,
      color: "#B58D9B",
    },
  ],

  year: [
    {
      id: "coffee",
      name: "قهوه و دانه قهوه",
      percentage: 36,
      color: "#A87954",
    },
    {
      id: "equipment",
      name: "تجهیزات دم‌آوری",
      percentage: 20,
      color: "#D6A66F",
    },
    {
      id: "accessories",
      name: "لوازم جانبی",
      percentage: 11,
      color: "#718C78",
    },
    {
      id: "cups",
      name: "ماگ و فنجان",
      percentage: 8,
      color: "#B58D9B",
    },
  ],

  all: [
    {
      id: "coffee",
      name: "قهوه و دانه قهوه",
      percentage: 35,
      color: "#A87954",
    },
    {
      id: "equipment",
      name: "تجهیزات دم‌آوری",
      percentage: 20,
      color: "#D6A66F",
    },
    {
      id: "accessories",
      name: "لوازم جانبی",
      percentage: 12,
      color: "#718C78",
    },
    {
      id: "cups",
      name: "ماگ و فنجان",
      percentage: 8,
      color: "#B58D9B",
    },
  ],
};

const BRAND_DATA: RevenueBreakdownItem[] = [
  {
    id: "hario",
    name: "Hario",
    percentage: 22,
    color: "#A87954",
  },
  {
    id: "timemore",
    name: "Timemore",
    percentage: 17,
    color: "#D6A66F",
  },
  {
    id: "lavazza",
    name: "Lavazza",
    percentage: 13,
    color: "#718C78",
  },
  {
    id: "delonghi",
    name: "De'Longhi",
    percentage: 9,
    color: "#B58D9B",
  },
];

const PRODUCT_DATA: RevenueBreakdownItem[] = [
  {
    id: "espresso",
    name: "دان قهوه اسپرسو",
    percentage: 18,
    color: "#A87954",
  },
  {
    id: "french-press",
    name: "فرنچ پرس",
    percentage: 14,
    color: "#D6A66F",
  },
  {
    id: "moka-pot",
    name: "موکاپات",
    percentage: 11,
    color: "#718C78",
  },
  {
    id: "coffee-grinder",
    name: "آسیاب قهوه",
    percentage: 8,
    color: "#B58D9B",
  },
];

export const REVENUE_CATEGORY_MOCK_DATA: Record<
  RevenuePeriod,
  RevenueBreakdownData
> = {
  week: {
    categories: CATEGORY_DATA.week,
    brands: BRAND_DATA,
    products: PRODUCT_DATA,
    remainingLabels: {
      categories: "سایر دسته‌بندی‌ها",
      brands: "سایر برندها",
      products: "سایر محصولات",
    },
  },

  month: {
    categories: CATEGORY_DATA.month,
    brands: BRAND_DATA,
    products: PRODUCT_DATA,
    remainingLabels: {
      categories: "سایر دسته‌بندی‌ها",
      brands: "سایر برندها",
      products: "سایر محصولات",
    },
  },

  year: {
    categories: CATEGORY_DATA.year,
    brands: BRAND_DATA,
    products: PRODUCT_DATA,
    remainingLabels: {
      categories: "سایر دسته‌بندی‌ها",
      brands: "سایر برندها",
      products: "سایر محصولات",
    },
  },

  all: {
    categories: CATEGORY_DATA.all,
    brands: BRAND_DATA,
    products: PRODUCT_DATA,
    remainingLabels: {
      categories: "سایر دسته‌بندی‌ها",
      brands: "سایر برندها",
      products: "سایر محصولات",
    },
  },
};
