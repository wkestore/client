"use client";

import { PlusIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { addItem } from "components/cart/actions";
import { Product, ProductVariant } from "lib/shopify/types";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { useCart } from "./cart-context";

function SubmitButton({
  availableForSale,
  selectedVariantId,
}: {
  availableForSale: boolean;
  selectedVariantId: string | undefined;
}) {
  const buttonClasses =
    "relative flex min-h-14 w-full items-center justify-center bg-[#D92F36] px-6 py-4 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B9252B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]";
  const disabledClasses = "cursor-not-allowed opacity-60 hover:opacity-60";

  if (!availableForSale) {
    return (
      <button disabled className={clsx(buttonClasses, disabledClasses)}>
        Agotado por ahora
      </button>
    );
  }

  if (!selectedVariantId) {
    return (
      <button
        aria-label="Please select an option"
        disabled
        className={clsx(buttonClasses, disabledClasses)}
      >
        <div className="absolute left-0 ml-4">
          <PlusIcon className="h-5" />
        </div>
        Añadir al carrito
      </button>
    );
  }

  return (
    <button
      aria-label="Añadir al carrito"
      className={clsx(buttonClasses, {
        "hover:opacity-90": true,
      })}
    >
      <div className="absolute left-0 ml-4">
        <PlusIcon className="h-5" />
      </div>
      Añadir al carrito
    </button>
  );
}

export function AddToCart({ product }: { product: Product }) {
  const { variants } = product;
  const { addCartItem } = useCart();
  const searchParams = useSearchParams();
  const [message, formAction] = useActionState(addItem, null);

  const selectedVariant = variants.find(
    (variant: ProductVariant) =>
      variant.availableForSale &&
      variant.selectedOptions.every((option) => {
        const selectedValue = searchParams.get(option.name.toLowerCase());
        return !selectedValue || selectedValue === option.value;
      }),
  );
  const selectedVariantId = selectedVariant?.id;
  const addItemAction = formAction.bind(null, selectedVariantId);

  return (
    <form
      action={async () => {
        if (!selectedVariant) return;
        addCartItem(selectedVariant, product);
        addItemAction();
      }}
    >
      <SubmitButton
        availableForSale={selectedVariant?.availableForSale ?? false}
        selectedVariantId={selectedVariantId}
      />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
