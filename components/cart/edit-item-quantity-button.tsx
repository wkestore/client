"use client";

import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { updateItemQuantity } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import type { CartItem } from "lib/shopify/types";
import { useActionState } from "react";

function SubmitButton({
  type,
  onClick,
}: {
  type: "plus" | "minus";
  onClick?: () => void;
}) {
  return (
    <button
      type={onClick ? "button" : "submit"}
      onClick={onClick}
      aria-label={type === "plus" ? "Aumentar cantidad" : "Reducir cantidad"}
      className="grid size-10 flex-none place-items-center text-[#102B50] transition-colors hover:bg-[#EDE8DD] hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]"
    >
      {type === "plus" ? (
        <PlusIcon className="size-4" />
      ) : (
        <MinusIcon className="size-4" />
      )}
    </button>
  );
}

export function EditItemQuantityButton({
  item,
  type,
  optimisticUpdate,
}: {
  item: CartItem;
  type: "plus" | "minus";
  optimisticUpdate: any;
}) {
  const { previewMode } = useCart();
  const [message, formAction] = useActionState(updateItemQuantity, null);
  const payload = {
    merchandiseId: item.merchandise.id,
    quantity: type === "plus" ? item.quantity + 1 : item.quantity - 1,
  };
  const updateItemQuantityAction = formAction.bind(null, payload);

  if (previewMode) {
    return (
      <SubmitButton
        type={type}
        onClick={() => optimisticUpdate(payload.merchandiseId, type)}
      />
    );
  }

  return (
    <form
      action={async () => {
        optimisticUpdate(payload.merchandiseId, type);
        updateItemQuantityAction();
      }}
    >
      <SubmitButton type={type} />
      <p aria-live="polite" className="sr-only" role="status">
        {message}
      </p>
    </form>
  );
}
