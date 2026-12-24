import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AddToCart } from "components/cart/add-to-cart";
import Price from "components/price";
import Prose from "components/prose";
import type { ArtworkDetails, Product } from "lib/shopify/types";
import { VariantSelector } from "./variant-selector";

const artworkFieldLabels = {
  medium: "Material o técnica",
  dimensions: "Dimensiones",
  year: "Año",
  work_type: "Tipo de obra",
  edition: "Edición",
  framing: "Enmarcado",
} as const;

export function ProductDescription({
  product,
  isArtwork = false,
  artworkDetails = {},
}: {
  product: Product;
  isArtwork?: boolean;
  artworkDetails?: ArtworkDetails;
}) {
  const backHref = isArtwork ? "/arte#galeria" : "/tienda";
  const filledArtworkDetails = Object.entries(artworkFieldLabels).filter(
    ([key]) => artworkDetails[key as keyof ArtworkDetails]?.trim(),
  );

  return (
    <div className="self-start lg:sticky lg:top-24">
      <Link
        href={backHref}
        className="mb-8 inline-flex items-center gap-2 text-xs text-[#466581] transition-colors hover:text-[#D92F36]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {isArtwork ? "Volver a las obras" : "Volver a la tienda"}
      </Link>
      <p className="home-eyebrow">
        {isArtwork ? "Obra de Thomas Queta" : "Creaciones W’ke"}
      </p>
      <h1 className="home-display-title mt-4 break-words">{product.title}</h1>
      <div className="mt-6 border-y border-[#D4DCDF] py-5">
        <div className="font-serif text-3xl text-[#102B50]">
          {product.priceRange.minVariantPrice.amount ===
          product.priceRange.maxVariantPrice.amount ? (
            <Price
              amount={product.priceRange.minVariantPrice.amount}
              currencyCode={product.priceRange.minVariantPrice.currencyCode}
            />
          ) : (
            <>
              <span className="mr-2 font-sans text-sm text-[#466581]">
                Desde
              </span>
              <Price
                amount={product.priceRange.minVariantPrice.amount}
                currencyCode={product.priceRange.minVariantPrice.currencyCode}
              />
            </>
          )}
        </div>
        <p className="mt-2 text-xs text-[#466581]">
          Impuestos incluidos cuando corresponda.
        </p>
      </div>
      {product.descriptionHtml ? (
        <Prose
          html={product.descriptionHtml}
          className="mt-6 max-w-none text-sm leading-7 text-[#466581] prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-normal prose-headings:text-[#102B50] prose-p:my-4 prose-p:text-[#466581] prose-strong:text-[#102B50] prose-a:text-[#D92F36] prose-a:underline prose-ul:my-4 prose-li:my-1"
        />
      ) : null}
      {isArtwork && filledArtworkDetails.length > 0 ? (
        <dl className="mt-6 grid gap-y-3 border-y border-[#D4DCDF] py-5 text-sm sm:grid-cols-2 sm:gap-x-6">
          {filledArtworkDetails.map(([key, label]) => (
            <div key={key} className="flex flex-col gap-1">
              <dt className="text-xs text-[#466581]">{label}</dt>
              <dd className="text-[#102B50]">
                {artworkDetails[key as keyof ArtworkDetails]}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div className="mt-8">
        <VariantSelector
          options={product.options}
          variants={product.variants}
        />
        <AddToCart product={product} />
      </div>
      {isArtwork ? (
        <p className="mt-6 border-t border-[#D4DCDF] pt-4 text-xs leading-6 text-[#466581]">
          Estado de la obra:{" "}
          {product.availableForSale ? "Disponible" : "Agotada"}.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 border-t border-[#D4DCDF] pt-5 text-xs leading-5 text-[#466581]">
          <p className="pr-4">
            Preparado con cuidado
            <br />
            <span className="text-[#102B50]">Desde nuestro territorio</span>
          </p>
          <p className="border-l border-[#D4DCDF] pl-4">
            Disponibilidad
            <br />
            <span className="text-[#102B50]">
              {product.availableForSale
                ? "Disponible para compra"
                : "Agotado por ahora"}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
