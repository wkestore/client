"use client";

import { Dialog, Transition } from "@headlessui/react";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import LoadingDots from "components/loading-dots";
import Price from "components/price";
import { DEFAULT_OPTION } from "lib/constants";
import { createUrl } from "lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { redirectToCheckout } from "./actions";
import { useCart } from "./cart-context";
import { DeleteItemButton } from "./delete-item-button";
import { EditItemQuantityButton } from "./edit-item-quantity-button";
import OpenCart from "./open-cart";

type MerchandiseSearchParams = {
  [key: string]: string;
};

export default function CartModal() {
  const { cart, updateCartItem, previewMode, previewReady } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const quantityRef = useRef(cart?.totalQuantity ?? 0);
  const readyRef = useRef(false);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  useEffect(() => {
    if (previewMode && !previewReady) return;
    const quantity = cart?.totalQuantity ?? 0;
    if (!readyRef.current) {
      quantityRef.current = quantity;
      readyRef.current = true;
      return;
    }
    if (quantity > quantityRef.current && !isOpen) setIsOpen(true);
    quantityRef.current = quantity;
  }, [isOpen, cart?.totalQuantity, previewMode, previewReady]);

  return (
    <>
      <button
        type="button"
        aria-label={`Abrir carrito, ${cart?.totalQuantity ?? 0} ${cart?.totalQuantity === 1 ? "producto" : "productos"}`}
        onClick={openCart}
        className="flex min-h-11 cursor-pointer items-center gap-2 text-[#102B50] transition-colors hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]"
      >
        <OpenCart quantity={cart?.totalQuantity} />
        <span className="hidden lg:inline">({cart?.totalQuantity ?? 0})</span>
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeCart} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-opacity duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-[#102B50]/35" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-transform duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-transform duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="fixed inset-y-0 right-0 flex h-full w-full max-w-[500px] flex-col bg-[#FAF8F4] text-[#102B50] shadow-2xl [color-scheme:light]">
              <div className="flex shrink-0 items-start justify-between gap-5 border-b border-[#D4DCDF] px-5 pb-5 pt-6 sm:px-8 sm:pb-6 sm:pt-8">
                <div>
                  <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527392]">
                    <span
                      aria-hidden="true"
                      className="h-px w-7 bg-[#D92F36]"
                    />
                    {previewMode ? "Vista de muestra" : "Tu selección"}
                  </p>
                  <Dialog.Title className="mt-3 font-serif text-[clamp(2.25rem,6vw,3.25rem)] leading-none tracking-[-0.04em]">
                    Mi carrito
                  </Dialog.Title>
                  <p className="mt-3 text-xs text-[#527392]">
                    {cart?.totalQuantity ?? 0}{" "}
                    {cart?.totalQuantity === 1 ? "producto" : "productos"}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar carrito"
                  onClick={closeCart}
                  className="grid size-11 shrink-0 place-items-center border border-[#D4DCDF] transition-colors hover:border-[#D92F36] hover:text-[#D92F36]"
                >
                  <X aria-hidden="true" className="size-5 stroke-[1.5]" />
                </button>
              </div>

              {!cart || cart.lines.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-8 py-12 text-center">
                  <div className="grid size-24 place-items-center rounded-full border border-[#D4DCDF] bg-[#F1EDE4]">
                    <ShoppingBag
                      aria-hidden="true"
                      className="size-10 stroke-[1.25] text-[#466581]"
                    />
                  </div>
                  <h2 className="mt-7 font-serif text-3xl leading-tight tracking-[-0.03em]">
                    Tu carrito está vacío
                  </h2>
                  <p className="mt-3 max-w-xs text-sm leading-7 text-[#466581]">
                    Explora las creaciones W’ke y encuentra algo para llevar
                    contigo.
                  </p>
                  <Link
                    href="/tienda"
                    onClick={closeCart}
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B9252B]"
                  >
                    Explorar la tienda{" "}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              ) : (
                <div className="flex min-h-0 flex-1 flex-col">
                  <ul className="min-h-0 flex-1 overflow-y-auto px-5 sm:px-8">
                    {[...cart.lines]
                      .sort((a, b) =>
                        a.merchandise.product.title.localeCompare(
                          b.merchandise.product.title,
                        ),
                      )
                      .map((item) => {
                        const merchandiseSearchParams =
                          {} as MerchandiseSearchParams;

                        item.merchandise.selectedOptions.forEach(
                          ({ name, value }) => {
                            if (value !== DEFAULT_OPTION) {
                              merchandiseSearchParams[name.toLowerCase()] =
                                value;
                            }
                          },
                        );

                        const merchandiseUrl =
                          previewMode &&
                          item.merchandise.product.handle !== "preview-riego"
                            ? "/tienda#catalogo"
                            : createUrl(
                                `/product/${item.merchandise.product.handle}`,
                                new URLSearchParams(merchandiseSearchParams),
                              );

                        return (
                          <li
                            key={item.merchandise.id}
                            className="border-b border-[#D4DCDF] py-6"
                          >
                            <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-5">
                              <Link
                                href={merchandiseUrl}
                                onClick={closeCart}
                                className="relative block aspect-square bg-[#EDE8DD]"
                                aria-label={`Ver ${item.merchandise.product.title}`}
                              >
                                {item.merchandise.product.featuredImage?.url ? (
                                  <Image
                                    src={
                                      item.merchandise.product.featuredImage.url
                                    }
                                    alt={
                                      item.merchandise.product.featuredImage
                                        .altText ||
                                      item.merchandise.product.title
                                    }
                                    fill
                                    sizes="104px"
                                    className="object-contain"
                                  />
                                ) : (
                                  <ShoppingBag
                                    aria-hidden="true"
                                    className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 text-[#527392]"
                                  />
                                )}
                              </Link>
                              <div className="min-w-0">
                                <div className="flex items-start justify-between gap-3">
                                  <Link
                                    href={merchandiseUrl}
                                    onClick={closeCart}
                                    className="min-w-0 font-serif text-lg leading-tight hover:text-[#D92F36]"
                                  >
                                    {item.merchandise.product.title}
                                  </Link>
                                  <DeleteItemButton
                                    item={item}
                                    optimisticUpdate={updateCartItem}
                                  />
                                </div>
                                {item.merchandise.title !== DEFAULT_OPTION ? (
                                  <p className="mt-1 text-xs leading-5 text-[#527392]">
                                    {item.merchandise.title}
                                  </p>
                                ) : null}
                                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                                  <div className="inline-flex h-10 items-center border border-[#D4DCDF]">
                                    <EditItemQuantityButton
                                      item={item}
                                      type="minus"
                                      optimisticUpdate={updateCartItem}
                                    />
                                    <span className="min-w-8 text-center text-sm tabular-nums">
                                      {item.quantity}
                                    </span>
                                    <EditItemQuantityButton
                                      item={item}
                                      type="plus"
                                      optimisticUpdate={updateCartItem}
                                    />
                                  </div>
                                  <Price
                                    className="font-serif text-lg leading-none"
                                    amount={item.cost.totalAmount.amount}
                                    currencyCode={
                                      item.cost.totalAmount.currencyCode
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                  </ul>
                  <div className="shrink-0 border-t border-[#D4DCDF] bg-[#F1EDE4] px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pt-6">
                    <div className="flex items-center justify-between gap-4 text-sm text-[#466581]">
                      <span>Subtotal</span>
                      <Price
                        className="text-[#102B50]"
                        amount={cart.cost.subtotalAmount.amount}
                        currencyCode={cart.cost.subtotalAmount.currencyCode}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-4 text-sm text-[#466581]">
                      <span>Envío</span>
                      <span>Se calcula al pagar</span>
                    </div>
                    {Number(cart.cost.totalTaxAmount.amount) > 0 ? (
                      <div className="mt-3 flex items-center justify-between gap-4 text-sm text-[#466581]">
                        <span>Impuestos estimados</span>
                        <Price
                          className="text-[#102B50]"
                          amount={cart.cost.totalTaxAmount.amount}
                          currencyCode={cart.cost.totalTaxAmount.currencyCode}
                        />
                      </div>
                    ) : null}
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#C9D3DD] pt-4">
                      <span className="font-serif text-xl">Total estimado</span>
                      <Price
                        className="font-serif text-xl"
                        amount={cart.cost.totalAmount.amount}
                        currencyCode={cart.cost.totalAmount.currencyCode}
                      />
                    </div>
                    <p className="mt-2 text-xs leading-5 text-[#527392]">
                      El envío y los impuestos finales se confirman al pagar.
                    </p>
                    {previewMode ? (
                      <div className="mt-5">
                        <button
                          type="button"
                          disabled
                          className="flex min-h-13 w-full cursor-not-allowed items-center justify-center bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white opacity-60"
                        >
                          Pago no disponible en la muestra
                        </button>
                        <p className="mt-2 text-xs leading-5 text-[#527392]">
                          Estos productos y precios son ilustrativos. No se
                          enviará ningún pedido.
                        </p>
                      </div>
                    ) : (
                      <form action={redirectToCheckout} className="mt-5">
                        <CheckoutButton />
                      </form>
                    )}
                    <button
                      type="button"
                      onClick={closeCart}
                      className="mt-3 flex min-h-11 w-full items-center justify-center text-xs font-semibold uppercase tracking-[0.08em] text-[#102B50] underline decoration-[#D92F36] underline-offset-4 hover:text-[#D92F36]"
                    >
                      Seguir explorando
                    </button>
                  </div>
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

function CheckoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="flex min-h-13 w-full items-center justify-center gap-3 bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B9252B] disabled:cursor-wait disabled:opacity-70"
      type="submit"
      disabled={pending}
    >
      {pending ? (
        <LoadingDots className="bg-white" />
      ) : (
        <>
          Ir a pagar <ArrowRight aria-hidden="true" className="size-4" />
        </>
      )}
    </button>
  );
}
