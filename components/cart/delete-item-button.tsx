"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { removeItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import type { CartItem } from "lib/shopify/types";
import { useActionState } from "react";

export function DeleteItemButton({
  item,
  optimisticUpdate,
}: {
  item: CartItem;
  optimisticUpdate: any;
}) {
  const { previewMode } = useCart();
  const [message, formAction] = useActionState(removeItem, null);
  const merchandiseId = item.merchandise.id;
  const removeItemAction = formAction.bind(null, merchandiseId);

  const button = (
    <button
      type={previewMode ? "button" : "submit"}
      onClick={
        previewMode
          ? () => optimisticUpdate(merchandiseId, "delete")
          : undefined
      }
      aria-label={`Quitar ${item.merchandise.product.title} del carrito`}
      className="grid size-9 shrink-0 place-items-center text-[#527392] transition-colors hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]"
    >
      <XMarkIcon className="size-4" />
    </button>
  );

  if (previewMode) return button;

  return (
    <form
      action={async () => {
        optimisticUpdate(merchandiseId, "delete");
        removeItemAction();
      }}
    >
      {button}
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
