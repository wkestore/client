"use client";

import { addItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import type { Product, ProductVariant } from "lib/shopify/types";
import { ArrowLeft, ArrowRight, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";

function productCategory(product: Product) {
  const text = `${product.title} ${product.tags.join(" ")}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  if (text.includes("artesania") || text.includes("collar"))
    return "Artesanías";
  if (text.includes("planta") || text.includes("aromatic")) {
    return "Plantas aromáticas";
  }
  if (text.includes("riego")) return "Riegos medicinales";
  if (text.includes("arte")) return "Arte y creación";
  return "Creaciones W’ke";
}

function formatPrice(product: Product) {
  const price = product.priceRange.minVariantPrice;
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: price.currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(price.amount));
}

function RelatedProductCard({ product }: { product: Product }) {
  const { addCartItem } = useCart();
  const [message, formAction] = useActionState(addItem, null);
  const variant = product.variants.find(
    (item: ProductVariant) => item.availableForSale,
  );
  const addItemAction = formAction.bind(null, variant?.id);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-md border border-[#D9E0E7] bg-[#FEFDFC]">
      <Link
        href="/product/preview-riego"
        className="relative block aspect-[1.3] overflow-hidden bg-[#F1EEE7]"
      >
        {product.featuredImage?.url ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText || product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 85vw"
            className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="font-serif text-[10px] font-bold uppercase tracking-[0.13em] text-[#1680EB]">
          {productCategory(product)}
          <span className="ml-3 inline-block h-[2px] w-10 align-middle bg-[#F13D43]" />
        </p>
        <Link href="/product/preview-riego">
          <h3 className="mt-2 font-serif text-lg font-semibold leading-tight text-[#102B50] sm:text-xl">
            {product.title}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm leading-snug text-[#607C9D]">
          {product.description ||
            "Una creación inspirada en nuestro territorio."}
        </p>
        <p className="mt-auto pt-3 font-serif text-xl font-semibold text-[#102B50]">
          {formatPrice(product)}
        </p>

        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_46px] gap-2">
          <Link
            href="/product/preview-riego"
            className="inline-flex min-h-10 items-center justify-center gap-2 bg-[#F13D43] px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#D92F36] sm:text-xs"
          >
            Ver producto <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <form
            action={async () => {
              if (!variant) return;
              addCartItem(variant, product);
              await addItemAction();
            }}
          >
            <button
              type="submit"
              disabled={!variant || !product.availableForSale}
              aria-label={`Añadir ${product.title} al carrito`}
              className="grid min-h-10 w-full place-items-center border border-[#F13D43] text-[#F13D43] transition-colors hover:bg-[#FFF0EF] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingCart aria-hidden="true" className="h-5 w-5" />
            </button>
            <p aria-live="polite" className="sr-only" role="status">
              {message}
            </p>
          </form>
        </div>
      </div>
    </article>
  );
}

export default function RelatedProducts({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleProducts = products.slice(0, 8);
  const pageCount = visibleProducts.length;
  const [lastIndex, setLastIndex] = useState(Math.max(0, pageCount - 1));

  useEffect(() => {
    const updateLastIndex = () => {
      const track = trackRef.current;
      const card = track?.querySelector("li");
      if (!track || !card) {
        setLastIndex(0);
        setActiveIndex(0);
        return;
      }
      const distance = card.getBoundingClientRect().width + 16;
      const visibleCount = Math.max(
        1,
        Math.floor((track.clientWidth + 16) / distance),
      );
      setLastIndex(Math.max(0, pageCount - visibleCount));
    };

    updateLastIndex();
    window.addEventListener("resize", updateLastIndex);
    return () => window.removeEventListener("resize", updateLastIndex);
  }, [pageCount]);

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector("li");
    if (!card) return;

    const distance = card.getBoundingClientRect().width + 16;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <section
      className="py-10 sm:py-14"
      aria-labelledby="related-products-title"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-[780px] border-l-[3px] border-[#F13D43] pl-5 sm:pl-6">
          <p className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-[#52789E] sm:text-sm">
            También te puede interesar
          </p>
          <h2
            id="related-products-title"
            className="mt-1 font-serif text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#102B50]"
          >
            Otras creaciones de W’ke
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#607C9D] sm:text-base">
            Descubre más productos elaborados con plantas, saberes y manos de
            nuestro territorio. Cada artículo refleja nuestra historia y el
            cuidado por la naturaleza.
          </p>
        </div>

        {pageCount > 0 ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="mr-2 text-xs font-semibold tracking-[0.08em] text-[#244A70] sm:text-sm">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(pageCount).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label="Ver productos anteriores"
              onClick={() => scroll(-1)}
              disabled={activeIndex === 0}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#1680EB] text-[#1680EB] transition-colors hover:bg-[#EAF2F8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Ver más productos"
              onClick={() => scroll(1)}
              disabled={activeIndex >= lastIndex}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#F13D43] text-[#F13D43] transition-colors hover:bg-[#FFF0EF] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        ) : null}
      </div>

      {visibleProducts.length ? (
        <ul
          ref={trackRef}
          onScroll={(event) => {
            const track = event.currentTarget;
            const card = track.querySelector("li");
            if (!card) return;
            const distance = (card as HTMLLIElement).offsetWidth + 16;
            setActiveIndex(
              Math.min(lastIndex, Math.round(track.scrollLeft / distance)),
            );
          }}
          className="grid grid-flow-col auto-cols-[82%] snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:auto-cols-[48%] lg:auto-cols-[calc((100%-3rem)/4)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleProducts.map((product) => (
            <li key={product.handle} className="h-full snap-start">
              <RelatedProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="border border-[#D9E0E7] bg-[#FEFDFC] px-5 py-8 text-sm text-[#607C9D]">
          Los productos recomendados aparecerán aquí cuando estén disponibles.
        </p>
      )}
    </section>
  );
}
