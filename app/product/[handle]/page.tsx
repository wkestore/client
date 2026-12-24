import Footer from "components/layout/footer";
import { Gallery } from "components/product/gallery";
import { ProductDescription } from "components/product/product-description";
import { HIDDEN_PRODUCT_TAG } from "lib/constants";
import {
  getArtworkDetails,
  getCollectionProducts,
  getProduct,
} from "lib/shopify";
import type { Image as ShopifyImage } from "lib/shopify/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { previewProducts } from "lib/storefront/preview-products";
import heroImage from "../../../assets/images/hero.webp";
import { PreviewProductDetails } from "components/product/preview-product-details";

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const product = await getPageProduct(params.handle);

  if (!product) {
    const sample = previewProducts.find((item) => item.id === params.handle);
    if (sample && sample.id !== "preview-riego") {
      return {
        title: "Riego medicinal W’ke | W’ke",
        description: sample.description,
        robots: { index: false, follow: true },
        alternates: { canonical: "/product/preview-riego" },
      };
    }
    if (!sample) return notFound();
    return {
      title: `${sample.title} | W’ke`,
      description: sample.description,
      robots: { index: false, follow: true },
    };
  }

  const { url, width, height, altText: alt } = product.featuredImage || {};
  const indexable = !product.tags.includes(HIDDEN_PRODUCT_TAG);

  return {
    title: product.seo.title || product.title,
    description: product.seo.description || product.description,
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
      },
    },
    openGraph: url
      ? {
          images: [
            {
              url,
              width,
              height,
              alt,
            },
          ],
        }
      : null,
  };
}

export default async function ProductPage(props: {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{
    source?: string | string[];
    presentacion?: string | string[];
  }>;
}) {
  const [params, searchParams] = await Promise.all([
    props.params,
    props.searchParams,
  ]);
  const product = await getPageProduct(params.handle);

  if (!product) {
    const sample = previewProducts.find((item) => item.id === params.handle);
    if (sample && sample.id !== "preview-riego") {
      return redirect("/product/preview-riego");
    }
    if (!sample) return notFound();
    return (
      <>
        <main className="min-h-[70vh] bg-[#FAF8F4] px-5 py-10 text-[#102B50] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-[1440px]">
            <Link
              href="/tienda"
              className="inline-flex items-center gap-2 text-xs text-[#466581] hover:text-[#D92F36]"
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Volver a la
              tienda
            </Link>
            <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div>
                <figure>
                  <Suspense
                    fallback={
                      <div className="aspect-square w-full max-w-[760px] bg-[#F1EDE4]" />
                    }
                  >
                    <Gallery
                      images={[
                        {
                          src: heroImage.src,
                          altText:
                            "Frasco de Riego medicinal W’ke entre plantas y agua",
                        },
                      ]}
                    />
                  </Suspense>
                </figure>
              </div>
              <PreviewProductDetails
                title={sample.title}
                description={sample.description}
                initialVolume={
                  typeof searchParams.presentacion === "string"
                    ? searchParams.presentacion
                    : undefined
                }
              />
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.featuredImage.url,
    offers: {
      "@type": "AggregateOffer",
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      highPrice: product.priceRange.maxVariantPrice.amount,
      lowPrice: product.priceRange.minVariantPrice.amount,
    },
  };
  const isArtwork =
    searchParams.source === "arte" || product.tags.includes("wke-obra");
  const artworkDetails = isArtwork
    ? await getArtworkDetails(params.handle)
    : undefined;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
      <main className="min-h-[70vh] bg-[#FAF8F4] px-5 py-10 text-[#102B50] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="w-full">
              <Suspense
                fallback={
                  <div className="relative aspect-square h-full max-h-[550px] w-full overflow-hidden" />
                }
              >
                <Gallery
                  images={product.images.map((image: ShopifyImage) => ({
                    src: image.url,
                    altText: image.altText,
                  }))}
                />
              </Suspense>
            </div>

            <div className="w-full">
              <Suspense fallback={null}>
                <ProductDescription
                  product={product}
                  isArtwork={isArtwork}
                  artworkDetails={artworkDetails}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <Footer visualStyle={isArtwork ? "editorial" : "standard"} />
    </>
  );
}

async function getPageProduct(handle: string) {
  const product = await getProduct(handle);
  if (product || handle !== "preview-riego") return product;

  const featuredProducts = await getCollectionProducts({
    collection: "hidden-homepage-featured-items",
  });
  return (
    featuredProducts.find((item) =>
      item.title.toLowerCase().includes("riego medicinal"),
    ) ?? featuredProducts[0]
  );
}
