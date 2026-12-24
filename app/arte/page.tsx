import ArtPage from "components/art/art-page";
import Footer from "components/layout/footer";
import {
  getCollectionProducts,
  getCollections,
  getPage,
  isShopifyConfigured,
} from "lib/shopify";
import type { Page, Product } from "lib/shopify/types";
import type { Metadata } from "next";
import { cache } from "react";

const ARTWORKS_COLLECTION_HANDLE = "obras-thomas-queta";

const getArtPage = cache(
  async (): Promise<Page | null> =>
    isShopifyConfigured ? (await getPage("arte")) || null : null,
);

async function getArtworks(): Promise<Product[]> {
  if (!isShopifyConfigured) return [];
  const collections = await getCollections();
  const dedicatedCollection = collections.find(
    (collection) => collection.handle === ARTWORKS_COLLECTION_HANDLE,
  );
  const artTerms = new Set([
    "arte",
    "art",
    "obra",
    "obras",
    "pintura",
    "pinturas",
    "escultura",
    "esculturas",
    "ilustracion",
    "ilustraciones",
  ]);
  const artCollections = dedicatedCollection
    ? [dedicatedCollection]
    : collections.filter((collection) => {
        if (collection.handle.startsWith("hidden-")) return false;
        const words = `${collection.handle} ${collection.title}`
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .split(/[^a-z0-9]+/);
        return words.some((word) => artTerms.has(word));
      });
  const products = (
    await Promise.all(
      artCollections.map((collection) =>
        getCollectionProducts({ collection: collection.handle }),
      ),
    )
  ).flat();
  return Array.from(
    new Map(products.map((product) => [product.id, product])).values(),
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getArtPage();
  const title = page?.seo?.title || page?.title || "Arte y creación";
  const description =
    page?.seo?.description ||
    page?.bodySummary ||
    "Un espacio para conocer el trabajo artístico de Thomas Queta y su relación con la naturaleza, el territorio y la identidad cultural.";
  return {
    title,
    description,
    alternates: { canonical: "/arte" },
    openGraph: { title, description, type: "website" },
  };
}

export default async function ArtePage() {
  const [page, artworks] = await Promise.all([getArtPage(), getArtworks()]);
  return (
    <>
      <ArtPage title={page?.title} body={page?.body} artworks={artworks} />
      <Footer visualStyle="editorial" />
    </>
  );
}
