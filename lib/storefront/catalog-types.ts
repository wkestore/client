import type { Money, Product } from "lib/shopify/types";

/** Product data consumed by the storefront catalog UI. */
export type CatalogProduct = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  avatar?: string;
  categoryIds: string[];
  price: Money | null;
  availableForSale: boolean | null;
  href: string | null;
  updatedAt: string;
  shopifyProduct?: Product;
};

/** Response envelope expected from a future storefront catalog endpoint. */
export type StorefrontCatalogResponse = {
  products: CatalogProduct[];
};
