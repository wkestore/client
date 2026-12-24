"use client";

import { useState } from "react";
import { useCart } from "components/cart/cart-context";
import { previewRiegoPresentations } from "lib/storefront/preview-products";

const presentations = previewRiegoPresentations;

function formatPrice(amount: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PreviewProductDetails({
  title,
  description,
  initialVolume,
}: {
  title: string;
  description: string;
  initialVolume?: string;
}) {
  const [selectedVolume, setSelectedVolume] = useState(
    presentations.some((item) => item.volume === initialVolume)
      ? initialVolume!
      : "120 ml",
  );
  const { addPreviewItem, previewReady } = useCart();
  const selected =
    presentations.find((item) => item.volume === selectedVolume) ??
    presentations[1];

  return (
    <div className="self-start lg:sticky lg:top-24">
      <p className="home-eyebrow">Producto destacado · W’ke</p>
      <h1 className="home-display-title mt-4 break-words">{title}</h1>
      <p className="home-subtitle mt-4">Un vínculo vivo con el territorio.</p>
      <p className="home-body mt-5 max-w-[470px]">{description}</p>

      <div className="mt-7">
        <fieldset>
          <legend className="home-field-label mb-3">
            Elige una presentación
          </legend>
          <div className="grid grid-cols-2">
            {presentations.map((presentation) => (
              <label
                key={presentation.volume}
                className={`flex min-h-[76px] cursor-pointer flex-col justify-center border-y border-[#C9D3DD] px-4 py-3 transition-colors hover:bg-[#F1EDE4] has-[:checked]:border-[#D92F36] ${presentation.volume === "60 ml" ? "border-r" : ""}`}
              >
                <span className="flex items-center gap-2 text-sm text-[#466581]">
                  <input
                    type="radio"
                    name="preview-volume"
                    value={presentation.volume}
                    checked={selectedVolume === presentation.volume}
                    onChange={() => setSelectedVolume(presentation.volume)}
                    className="accent-[#D92F36]"
                  />
                  {presentation.volume}
                </span>
                <strong className="mt-1 pl-6 font-serif text-lg font-normal text-[#102B50]">
                  {formatPrice(presentation.price)}
                </strong>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 flex items-end justify-between gap-4 border-b border-[#D4DCDF] pb-5">
          <div>
            <span className="home-caption block">Precio</span>
            <span
              aria-live="polite"
              className="mt-1 block font-serif text-3xl text-[#102B50]"
            >
              {formatPrice(selected.price)}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={!previewReady}
        onClick={() => addPreviewItem(selected.id)}
        className="home-action mt-6 flex min-h-14 w-full items-center justify-center bg-[#D92F36] px-6 text-center text-white disabled:cursor-wait disabled:opacity-60"
      >
        Añadir al carrito
      </button>
    </div>
  );
}
