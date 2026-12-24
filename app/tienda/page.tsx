import StorefrontCatalog, {
  type StoreCategory,
} from "components/storefront/storefront-catalog";
import Footer from "components/layout/footer";
import {
  getCollectionProducts,
  getCollections,
  getProducts,
  isShopifyConfigured,
} from "lib/shopify";
import { previewProducts } from "lib/storefront/preview-products";
import type { CatalogProduct } from "lib/storefront/catalog-types";

export const metadata = {
  title: "Tienda W’ke",
  description:
    "Descubre preparaciones botánicas, artesanías y plantas de W’ke. Explora los productos de nuestra familia y su conexión con el territorio.",
};

const categoryDefinitions = [
  { id: "riegos", title: "Riegos medicinales", icon: "drop", terms: ["riego"] },
  {
    id: "artesanias",
    title: "Artesanías",
    icon: "basket",
    terms: ["artesania", "canasto", "tejido"],
  },
  {
    id: "plantas",
    title: "Plantas aromáticas",
    icon: "sprout",
    terms: ["planta", "aromatica"],
  },
  { id: "kenene", title: "Kénene en gotas", icon: "leaf", terms: ["kenene"] },
  {
    id: "arte",
    title: "Arte y creación",
    icon: "palette",
    terms: ["arte", "creacion"],
  },
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function matchesCategory(value: string, terms: string[]) {
  const words = normalize(value).split(/[^a-z0-9]+/);
  return terms.some((term) =>
    words.some((word) =>
      term === "arte" ? word === term : word.startsWith(term),
    ),
  );
}

export default async function TiendaPage() {
  const [products, collections] = isShopifyConfigured
    ? await Promise.all([getProducts({}), getCollections()])
    : [[], []];

  const matchingCollections = categoryDefinitions.map((category) =>
    collections.filter(
      (collection) =>
        !collection.handle.startsWith("hidden-") &&
        matchesCategory(
          `${collection.title} ${collection.handle}`,
          category.terms,
        ),
    ),
  );
  const categoryProducts = await Promise.all(
    matchingCollections.map(async (items) =>
      (
        await Promise.all(
          items.map((collection) =>
            getCollectionProducts({ collection: collection.handle }),
          ),
        )
      ).flat(),
    ),
  );

  // Include collection products too, so a collection-only item is never lost.
  const allProducts = Array.from(
    new Map(
      [...products, ...categoryProducts.flat()].map((product) => [
        product.id,
        product,
      ]),
    ).values(),
  );
  const catalogProducts: CatalogProduct[] = isShopifyConfigured
    ? allProducts.map((product) => ({
        id: product.id,
        title: product.title,
        description: product.description,
        image: product.featuredImage?.url ?? null,
        categoryIds: categoryDefinitions
          .filter(
            (category, index) =>
              categoryProducts[index]?.some((item) => item.id === product.id) ||
              matchesCategory(
                `${product.title} ${product.tags.join(" ")}`,
                category.terms,
              ),
          )
          .map((category) => category.id),
        price: product.priceRange.minVariantPrice,
        availableForSale: product.availableForSale,
        href: `/product/${product.handle}`,
        updatedAt: product.updatedAt,
        shopifyProduct: product,
      }))
    : previewProducts.map((product) => ({
        ...product,
        href: "/product/preview-riego",
      }));
  const categories: StoreCategory[] = categoryDefinitions
    .map((category) => ({
      id: category.id,
      title: category.title,
      icon: category.icon,
      count: catalogProducts.filter((product) =>
        product.categoryIds.includes(category.id),
      ).length,
    }))
    .filter((category) => category.count > 0);

  return (
    <>
      <StorefrontCatalog
        products={catalogProducts}
        categories={categories}
        isPreview={!isShopifyConfigured}
      />
      <Footer />
    </>
  );
}
