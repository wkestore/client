"use client";

import type {
  Cart,
  CartItem,
  Product,
  ProductVariant,
} from "lib/shopify/types";
import {
  previewProducts,
  previewRiegoPresentations,
} from "lib/storefront/preview-products";
import React, {
  createContext,
  use,
  useContext,
  useMemo,
  useOptimistic,
  useEffect,
  useState,
} from "react";

type UpdateType = "plus" | "minus" | "delete";

type CartAction =
  | {
      type: "UPDATE_ITEM";
      payload: { merchandiseId: string; updateType: UpdateType };
    }
  | {
      type: "ADD_ITEM";
      payload: { variant: ProductVariant; product: Product };
    };

type CartContextType = {
  cartPromise: Promise<Cart | undefined>;
  previewMode: boolean;
  previewReady: boolean;
  previewQuantities: PreviewQuantities;
  addPreviewItem: (productId: string) => void;
  updatePreviewItem: (productId: string, updateType: UpdateType) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);
const previewStorageKey = "wke-preview-cart";
type PreviewQuantities = Record<string, number>;
const previewCartEntries = previewProducts.flatMap((product) =>
  product.id === "preview-riego"
    ? previewRiegoPresentations.map((presentation) => ({
        id: presentation.id,
        product,
        title: presentation.volume,
        price: presentation.price,
      }))
    : product.price
      ? [
          {
            id: product.id,
            product,
            title: "Default Title",
            price: Number(product.price.amount),
          },
        ]
      : [],
);

function readPreviewQuantities(): PreviewQuantities {
  try {
    const saved = JSON.parse(localStorage.getItem(previewStorageKey) ?? "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(
      previewCartEntries
        .map((entry) => [entry.id, saved[entry.id]])
        .filter(
          (entry): entry is [string, number] =>
            Number.isSafeInteger(entry[1]) && entry[1] > 0 && entry[1] <= 99,
        ),
    );
  } catch {
    return {};
  }
}

function buildPreviewCart(quantities: PreviewQuantities): Cart {
  const lines: CartItem[] = previewCartEntries.flatMap((entry) => {
    const { product } = entry;
    const quantity = quantities[entry.id] ?? 0;
    if (!quantity) return [];
    return [
      {
        id: undefined,
        quantity,
        cost: {
          totalAmount: {
            amount: (entry.price * quantity).toString(),
            currencyCode: "COP",
          },
        },
        merchandise: {
          id: entry.id,
          title: entry.title,
          selectedOptions:
            entry.title === "Default Title"
              ? []
              : [{ name: "presentacion", value: entry.title }],
          product: {
            id: product.id,
            handle: product.id,
            title: product.title,
            featuredImage: {
              url: product.image ?? "",
              altText: product.title,
              width: 1,
              height: 1,
            },
          },
        },
      },
    ];
  });
  return { ...createEmptyCart(), ...updateCartTotals(lines), lines };
}

function calculateItemCost(quantity: number, price: string): string {
  return (Number(price) * quantity).toString();
}

function updateCartItem(
  item: CartItem,
  updateType: UpdateType,
): CartItem | null {
  if (updateType === "delete") return null;

  const newQuantity =
    updateType === "plus" ? item.quantity + 1 : item.quantity - 1;
  if (newQuantity === 0) return null;

  const singleItemAmount = Number(item.cost.totalAmount.amount) / item.quantity;
  const newTotalAmount = calculateItemCost(
    newQuantity,
    singleItemAmount.toString(),
  );

  return {
    ...item,
    quantity: newQuantity,
    cost: {
      ...item.cost,
      totalAmount: {
        ...item.cost.totalAmount,
        amount: newTotalAmount,
      },
    },
  };
}

function createOrUpdateCartItem(
  existingItem: CartItem | undefined,
  variant: ProductVariant,
  product: Product,
): CartItem {
  const quantity = existingItem ? existingItem.quantity + 1 : 1;
  const totalAmount = calculateItemCost(quantity, variant.price.amount);

  return {
    id: existingItem?.id,
    quantity,
    cost: {
      totalAmount: {
        amount: totalAmount,
        currencyCode: variant.price.currencyCode,
      },
    },
    merchandise: {
      id: variant.id,
      title: variant.title,
      selectedOptions: variant.selectedOptions,
      product: {
        id: product.id,
        handle: product.handle,
        title: product.title,
        featuredImage: product.featuredImage,
      },
    },
  };
}

function updateCartTotals(
  lines: CartItem[],
): Pick<Cart, "totalQuantity" | "cost"> {
  const totalQuantity = lines.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = lines.reduce(
    (sum, item) => sum + Number(item.cost.totalAmount.amount),
    0,
  );
  const currencyCode = lines[0]?.cost.totalAmount.currencyCode ?? "USD";

  return {
    totalQuantity,
    cost: {
      subtotalAmount: { amount: totalAmount.toString(), currencyCode },
      totalAmount: { amount: totalAmount.toString(), currencyCode },
      totalTaxAmount: { amount: "0", currencyCode },
    },
  };
}

function createEmptyCart(): Cart {
  return {
    id: undefined,
    checkoutUrl: "",
    totalQuantity: 0,
    lines: [],
    cost: {
      subtotalAmount: { amount: "0", currencyCode: "USD" },
      totalAmount: { amount: "0", currencyCode: "USD" },
      totalTaxAmount: { amount: "0", currencyCode: "USD" },
    },
  };
}

function cartReducer(state: Cart | undefined, action: CartAction): Cart {
  const currentCart = state || createEmptyCart();

  switch (action.type) {
    case "UPDATE_ITEM": {
      const { merchandiseId, updateType } = action.payload;
      const updatedLines = currentCart.lines
        .map((item) =>
          item.merchandise.id === merchandiseId
            ? updateCartItem(item, updateType)
            : item,
        )
        .filter(Boolean) as CartItem[];

      if (updatedLines.length === 0) {
        return {
          ...currentCart,
          lines: [],
          totalQuantity: 0,
          cost: {
            ...currentCart.cost,
            totalAmount: { ...currentCart.cost.totalAmount, amount: "0" },
          },
        };
      }

      return {
        ...currentCart,
        ...updateCartTotals(updatedLines),
        lines: updatedLines,
      };
    }
    case "ADD_ITEM": {
      const { variant, product } = action.payload;
      const existingItem = currentCart.lines.find(
        (item) => item.merchandise.id === variant.id,
      );
      const updatedItem = createOrUpdateCartItem(
        existingItem,
        variant,
        product,
      );

      const updatedLines = existingItem
        ? currentCart.lines.map((item) =>
            item.merchandise.id === variant.id ? updatedItem : item,
          )
        : [...currentCart.lines, updatedItem];

      return {
        ...currentCart,
        ...updateCartTotals(updatedLines),
        lines: updatedLines,
      };
    }
    default:
      return currentCart;
  }
}

export function CartProvider({
  children,
  cartPromise,
  previewMode,
}: {
  children: React.ReactNode;
  cartPromise: Promise<Cart | undefined>;
  previewMode: boolean;
}) {
  const [previewQuantities, setPreviewQuantities] = useState<PreviewQuantities>(
    {},
  );
  const [previewHydrated, setPreviewHydrated] = useState(false);

  useEffect(() => {
    if (!previewMode) return;
    setPreviewQuantities(readPreviewQuantities());
    setPreviewHydrated(true);
  }, [previewMode]);

  useEffect(() => {
    if (!previewMode || !previewHydrated) return;
    try {
      localStorage.setItem(
        previewStorageKey,
        JSON.stringify(previewQuantities),
      );
    } catch {
      // The preview cart still works for this visit if storage is unavailable.
    }
  }, [previewMode, previewHydrated, previewQuantities]);

  const addPreviewItem = (productId: string) => {
    if (
      !previewMode ||
      !previewCartEntries.some((entry) => entry.id === productId)
    )
      return;
    setPreviewQuantities((current) => ({
      ...current,
      [productId]: Math.min((current[productId] ?? 0) + 1, 99),
    }));
  };

  const updatePreviewItem = (productId: string, updateType: UpdateType) => {
    setPreviewQuantities((current) => {
      const quantity = current[productId] ?? 0;
      const nextQuantity =
        updateType === "delete"
          ? 0
          : updateType === "plus"
            ? Math.min(quantity + 1, 99)
            : Math.max(quantity - 1, 0);
      const next = { ...current };
      if (nextQuantity) next[productId] = nextQuantity;
      else delete next[productId];
      return next;
    });
  };

  return (
    <CartContext.Provider
      value={{
        cartPromise,
        previewMode,
        previewReady: previewHydrated,
        previewQuantities,
        addPreviewItem,
        updatePreviewItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }

  const initialCart = use(context.cartPromise);
  const [optimisticCart, updateOptimisticCart] = useOptimistic(
    initialCart,
    cartReducer,
  );
  const previewCart = useMemo(
    () => buildPreviewCart(context.previewQuantities),
    [context.previewQuantities],
  );

  const updateCartItem = (merchandiseId: string, updateType: UpdateType) => {
    if (context.previewMode) {
      context.updatePreviewItem(merchandiseId, updateType);
      return;
    }
    updateOptimisticCart({
      type: "UPDATE_ITEM",
      payload: { merchandiseId, updateType },
    });
  };

  const addCartItem = (variant: ProductVariant, product: Product) => {
    updateOptimisticCart({ type: "ADD_ITEM", payload: { variant, product } });
  };

  return {
    cart: context.previewMode ? previewCart : optimisticCart,
    previewMode: context.previewMode,
    previewReady: context.previewReady,
    updateCartItem,
    addCartItem,
    addPreviewItem: context.addPreviewItem,
  };
}
