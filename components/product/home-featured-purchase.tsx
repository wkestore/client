"use client";

import { addItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import { DEFAULT_OPTION } from "lib/constants";
import type { Product } from "lib/shopify/types";
import { previewRiegoPresentations } from "lib/storefront/preview-products";
import { createUrl } from "lib/utils";
import { ArrowRight, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import { useActionState, useId, useState } from "react";
import type { FeaturedProductVariant } from "./home-featured-hero";

export function HomeFeaturedPurchase({
  href,
  variants,
  selectedVolume,
  product,
}: {
  href: string;
  variants: FeaturedProductVariant[];
  selectedVolume: string;
  product?: Product;
}) {
  const id = useId();
  const initialVolume = variants.some(
    (variant) => variant.volume === selectedVolume,
  )
    ? selectedVolume
    : variants[0]?.volume;
  const [activeVolume, setActiveVolume] = useState(initialVolume);
  const { addCartItem, addPreviewItem, previewMode, previewReady } = useCart();
  const [message, formAction, pending] = useActionState(addItem, null);
  const selected = variants.find((variant) => variant.volume === activeVolume);
  const shopifyVariant = product?.variants.find(
    (variant) => variant.id === selected?.id,
  );
  const previewVariant = previewRiegoPresentations.find(
    (variant) => variant.volume === activeVolume,
  );
  const canAdd = previewMode
    ? previewReady && !!previewVariant
    : !!product && !!shopifyVariant?.availableForSale;
  const productUrl = createUrl(
    href,
    new URLSearchParams(
      previewMode
        ? previewVariant
          ? [["presentacion", previewVariant.volume]]
          : []
        : (shopifyVariant?.selectedOptions ?? [])
            .filter((option) => option.value !== DEFAULT_OPTION)
            .map((option) => [option.name.toLowerCase(), option.value]),
    ),
  );
  const buttonClass =
    "flex min-h-[52px] items-center justify-center gap-3 bg-[#D92F36] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#BD252C] disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B50]";

  return (
    <div className="mt-7 max-w-[520px]">
      <fieldset>
        <legend className="home-field-label mb-2">
          Elige una presentación
        </legend>
        <div className="grid min-[360px]:grid-cols-2">
          {variants.map((variant, index) => {
            const optionId = `${id}-volume-${index}`;
            return (
              <label
                key={`${variant.volume}-${variant.price}`}
                htmlFor={optionId}
                className={`flex min-h-[68px] min-w-0 cursor-pointer items-center gap-3 border-y border-[#C9D3DD] px-3 py-3 transition-colors hover:bg-[#F1EDE4] has-[:checked]:border-[#D92F36] has-[:checked]:text-[#102B50] ${index > 0 ? "min-[360px]:border-l-0" : "min-[360px]:border-r"}`}
              >
                <input
                  id={optionId}
                  type="radio"
                  name={`${id}-volume`}
                  value={variant.volume}
                  checked={variant.volume === activeVolume}
                  onChange={() => setActiveVolume(variant.volume)}
                  className="size-4 shrink-0 accent-[#D92F36]"
                />
                <span className="flex min-w-0 flex-col text-xs leading-tight text-[#466581]">
                  <span>{variant.volume}</span>
                  <strong className="mt-1 break-words text-sm font-semibold leading-snug text-[#102B50]">
                    {variant.price}
                  </strong>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        {previewMode ? (
          <button
            type="button"
            disabled={!canAdd}
            onClick={() => previewVariant && addPreviewItem(previewVariant.id)}
            className={buttonClass}
          >
            <ShoppingBasket aria-hidden="true" className="size-4" />
            Añadir al carrito
          </button>
        ) : (
          <form
            action={async () => {
              if (!product || !shopifyVariant?.availableForSale) return;
              addCartItem(shopifyVariant, product);
              await formAction(shopifyVariant.id);
            }}
          >
            <button
              type="submit"
              disabled={!canAdd || pending}
              className={`${buttonClass} w-full`}
            >
              <ShoppingBasket aria-hidden="true" className="size-4" />
              {shopifyVariant && !shopifyVariant.availableForSale
                ? "Agotado"
                : "Añadir al carrito"}
            </button>
          </form>
        )}
        <Link
          href={productUrl}
          className="flex min-h-[52px] items-center justify-center gap-3 border border-[#C9D3DD] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#102B50] transition-colors hover:border-[#D92F36] hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B50]"
        >
          Ver producto
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      {message ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 text-xs text-[#B9252B]"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
