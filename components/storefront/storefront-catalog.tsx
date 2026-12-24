"use client";

import {
  ArrowRight,
  Check,
  ChevronDown,
  Droplet,
  Grid2X2,
  Leaf,
  List,
  Palette,
  Search,
  ShoppingBasket,
  SlidersHorizontal,
  Sprout,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import type { Money } from "lib/shopify/types";
import type { CatalogProduct } from "lib/storefront/catalog-types";
import { SelectField, TextField } from "components/forms/form-fields";
import { addItem } from "components/cart/actions";
import { useCart } from "components/cart/cart-context";
import craftImage from "../../assets/images/tienda-detalle-tejido.webp";

export type StoreCategory = {
  id: string;
  title: string;
  icon: string;
  count: number;
};

const categoryIcons = {
  drop: Droplet,
  basket: ShoppingBasket,
  sprout: Sprout,
  palette: Palette,
  leaf: Leaf,
} as const;

function currency(price: Money) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: price.currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(price.amount));
}

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function ProductPhoto({
  product,
  sizes,
}: {
  product: CatalogProduct;
  sizes: string;
}) {
  return product.image ? (
    <Image
      src={product.image}
      alt={product.title}
      fill
      sizes={sizes}
      className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
    />
  ) : product.avatar ? (
    <span className="absolute inset-0 flex items-center justify-center bg-[#EDE8DD]">
      <span className="flex size-32 items-center justify-center rounded-full border border-[#C9C3B5] bg-[#FAF8F4] text-[#466581] sm:size-36">
        {(() => {
          const AvatarIcon =
            categoryIcons[product.avatar as keyof typeof categoryIcons] ?? Leaf;
          return (
            <AvatarIcon aria-hidden="true" className="size-14 stroke-[1.1]" />
          );
        })()}
      </span>
    </span>
  ) : (
    <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#527392]">
      <Leaf aria-hidden="true" className="size-10 stroke-1" />
      <span className="text-xs">Imagen por venir</span>
    </span>
  );
}

function CartButton({ product }: { product: CatalogProduct }) {
  const { addCartItem, addPreviewItem, previewMode, previewReady } = useCart();
  const [message, formAction, pending] = useActionState(addItem, null);
  const shopifyProduct = product.shopifyProduct;
  const variant = shopifyProduct?.variants[0];
  const hasMultipleVariants = (shopifyProduct?.variants.length ?? 0) > 1;
  const canAdd =
    !!shopifyProduct &&
    !hasMultipleVariants &&
    !!variant?.availableForSale &&
    product.availableForSale === true;
  const buttonClass =
    "mt-3 flex min-h-11 w-full items-center justify-center gap-2 bg-[#D92F36] px-4 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B9252B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]";

  if (hasMultipleVariants && shopifyProduct && product.availableForSale) {
    return (
      <Link href={`/product/${shopifyProduct.handle}`} className={buttonClass}>
        Elegir opciones
      </Link>
    );
  }

  if (previewMode) {
    return (
      <button
        type="button"
        onClick={() => addPreviewItem(product.id)}
        disabled={!previewReady}
        aria-label={`Añadir ${product.title} al carrito de muestra`}
        className={`${buttonClass} disabled:cursor-wait disabled:opacity-50`}
      >
        <ShoppingBasket aria-hidden="true" className="size-4" />
        Añadir al carrito
      </button>
    );
  }

  return (
    <form
      action={async () => {
        if (!canAdd || !shopifyProduct || !variant) return;
        addCartItem(variant, shopifyProduct);
        await formAction(variant.id);
      }}
    >
      <button
        type="submit"
        disabled={!canAdd || pending}
        aria-label={`Añadir ${product.title} al carrito`}
        className={`${buttonClass} disabled:cursor-not-allowed disabled:opacity-50`}
      >
        <ShoppingBasket aria-hidden="true" className="size-4" />
        Añadir al carrito
      </button>
      {message ? (
        <p
          aria-live="polite"
          className="mt-2 text-xs text-[#B9252B]"
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}

export default function StorefrontCatalog({
  products,
  categories,
  isPreview = false,
}: {
  products: CatalogProduct[];
  categories: StoreCategory[];
  isPreview?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState("");
  const [query, setQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("featured");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const currencies = new Set(
    products.flatMap((product) =>
      product.price ? [product.price.currencyCode] : [],
    ),
  );
  const priceCurrency =
    currencies.size === 1 ? Array.from(currencies)[0] : undefined;
  const canFilterPrice = !isPreview && !!priceCurrency;
  const filterCount =
    Number(!!activeCategory) +
    Number(!!query.trim()) +
    Number(availableOnly) +
    Number(minPrice !== null) +
    Number(maxPrice !== null);

  const filteredProducts = useMemo(() => {
    const search = normalize(query.trim());
    const result = products.filter((product) => {
      if (activeCategory && !product.categoryIds.includes(activeCategory))
        return false;
      if (
        search &&
        !normalize(`${product.title} ${product.description}`).includes(search)
      )
        return false;
      if (availableOnly && product.availableForSale !== true) return false;
      if (
        minPrice !== null &&
        (!product.price || Number(product.price.amount) < minPrice)
      )
        return false;
      if (
        maxPrice !== null &&
        (!product.price || Number(product.price.amount) > maxPrice)
      )
        return false;
      return true;
    });
    if (sort === "price-asc" || sort === "price-desc") {
      result.sort((a, b) => {
        if (!a.price) return b.price ? 1 : 0;
        if (!b.price) return -1;
        const difference = Number(a.price.amount) - Number(b.price.amount);
        return sort === "price-asc" ? difference : -difference;
      });
    } else if (sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title, "es"));
    } else if (sort === "recent") {
      result.sort(
        (a, b) =>
          (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0),
      );
    }
    return result;
  }, [
    products,
    query,
    activeCategory,
    availableOnly,
    minPrice,
    maxPrice,
    sort,
  ]);

  function clearFilters() {
    setActiveCategory("");
    setQuery("");
    setAvailableOnly(false);
    setMinPrice(null);
    setMaxPrice(null);
  }

  return (
    <div className="min-h-[70vh] overflow-hidden bg-[#FAF8F4] pb-16 text-[#102B50] [color-scheme:light] sm:pb-20">
      <div className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-12"></div>

      <section
        id="catalogo"
        aria-label="Catálogo de productos"
        className="mx-auto max-w-[1600px] scroll-mt-28 px-5 pt-8 sm:px-8 sm:pt-10 lg:px-12"
      >
        <div className="mb-9 grid gap-4 sm:mb-10 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-8">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527392]">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Explora W’ke
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.95] tracking-[-0.04em]">
              Nuestro catálogo
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#466581] sm:pb-1 sm:text-base sm:leading-8">
            Encuentra una creación por categoría o busca lo que tienes en mente.
          </p>
        </div>
        <div className="flex gap-5 overflow-x-auto border-y border-[#D4DCDF] py-2 [scrollbar-width:thin] sm:gap-8">
          <button
            type="button"
            aria-pressed={!activeCategory}
            onClick={() => setActiveCategory("")}
            className={`inline-flex min-h-12 shrink-0 items-center gap-2 border-b-2 px-1 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36] ${!activeCategory ? "border-[#D92F36] text-[#102B50]" : "border-transparent text-[#527392] hover:border-[#C8C5BB] hover:text-[#102B50]"}`}
          >
            Todos <span className="opacity-75">{products.length}</span>
          </button>
          {categories.map((category) => {
            const Icon =
              categoryIcons[category.icon as keyof typeof categoryIcons] ??
              Leaf;
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex min-h-12 shrink-0 items-center gap-2 border-b-2 px-1 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36] ${active ? "border-[#D92F36] text-[#102B50]" : "border-transparent text-[#527392] hover:border-[#C8C5BB] hover:text-[#102B50]"}`}
              >
                <Icon aria-hidden="true" className="size-4 stroke-[1.5]" />
                {category.title}
                <span className="opacity-75">{category.count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-[340px]">
            <TextField
              label="Buscar en el catálogo"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="¿Qué estás buscando?"
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1 sm:w-[220px] sm:flex-none">
              <SelectField
                label="Ordenar productos"
                name="sort"
                value={sort}
                onChange={setSort}
                options={[
                  { value: "featured", label: "Destacados" },
                  ...(!isPreview
                    ? [{ value: "recent", label: "Más recientes" }]
                    : []),
                  ...(canFilterPrice
                    ? [
                        {
                          value: "price-asc",
                          label: "Precio: menor a mayor",
                        },
                        {
                          value: "price-desc",
                          label: "Precio: mayor a menor",
                        },
                      ]
                    : []),
                  { value: "name", label: "Nombre: A a Z" },
                ]}
              />
            </div>
            <div className="flex">
              <button
                type="button"
                aria-label="Vista en cuadrícula"
                aria-pressed={layout === "grid"}
                onClick={() => setLayout("grid")}
                className={`grid size-11 shrink-0 place-items-center border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36] ${layout === "grid" ? "border-[#D92F36] text-[#102B50]" : "border-transparent text-[#527392] hover:text-[#102B50]"}`}
              >
                <Grid2X2 aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Vista en lista"
                aria-pressed={layout === "list"}
                onClick={() => setLayout("list")}
                className={`grid size-11 shrink-0 place-items-center border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36] ${layout === "list" ? "border-[#D92F36] text-[#102B50]" : "border-transparent text-[#527392] hover:text-[#102B50]"}`}
              >
                <List aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {!isPreview && products.length > 0 ? (
          <details className="mb-5 border-y border-[#D4DCDF] py-3">
            <summary className="flex min-h-6 cursor-pointer list-none items-center gap-2 text-xs font-medium text-[#466581] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]">
              <SlidersHorizontal aria-hidden="true" className="size-4" /> Precio
              y disponibilidad
              <ChevronDown aria-hidden="true" className="ml-auto size-4" />
            </summary>
            <div className="mt-3 flex flex-wrap items-center gap-5 border-t border-[#D4DCDF] pb-1 pt-5">
              {canFilterPrice ? (
                <fieldset className="flex min-w-0 flex-wrap gap-3">
                  <legend className="mb-3 text-xs text-[#527392]">
                    Precio ({priceCurrency})
                  </legend>
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="Desde"
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      placeholder="0"
                      value={minPrice ?? ""}
                      onChange={(event) =>
                        setMinPrice(
                          event.target.value === ""
                            ? null
                            : Math.max(
                                0,
                                Math.min(
                                  Number(event.target.value),
                                  maxPrice ?? Infinity,
                                ),
                              ),
                        )
                      }
                    />
                    <TextField
                      label="Hasta"
                      type="number"
                      min={minPrice ?? 0}
                      step="any"
                      inputMode="decimal"
                      placeholder="Sin límite"
                      value={maxPrice ?? ""}
                      onChange={(event) =>
                        setMaxPrice(
                          event.target.value === ""
                            ? null
                            : Math.max(
                                minPrice ?? 0,
                                Number(event.target.value),
                              ),
                        )
                      }
                    />
                  </div>
                </fieldset>
              ) : null}
              <label className="flex min-h-11 cursor-pointer items-center gap-2 text-xs text-[#527392]">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(event) => setAvailableOnly(event.target.checked)}
                  className="size-4 accent-[#D92F36]"
                />{" "}
                Solo disponibles
              </label>
            </div>
          </details>
        ) : null}

        <div className="mb-5 flex min-h-6 flex-wrap items-center justify-between gap-3">
          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-xs text-[#527392]"
          >
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "producto" : "productos"}
            {isPreview ? " de muestra" : ""}
          </p>
          {filterCount > 0 ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-[#102B50] underline underline-offset-4"
            >
              Limpiar filtros ({filterCount}){" "}
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : null}
        </div>

        {filteredProducts.length ? (
          <ul
            className={`grid gap-x-8 gap-y-12 ${layout === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4" : "grid-cols-1 gap-y-10"}`}
          >
            {filteredProducts.map((product, index) => {
              const category = categories.find((item) =>
                product.categoryIds.includes(item.id),
              );
              const imageClass = `group relative block w-full overflow-hidden bg-[#EDE8DD] ${layout === "list" ? "aspect-[4/3] sm:aspect-square sm:min-h-[220px]" : "aspect-square"}`;
              const imageSizes =
                layout === "list"
                  ? "(min-width: 640px) 220px, 100vw"
                  : "(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw";
              const productHref = product.href ?? "/product/preview-riego";
              return (
                <li key={product.id}>
                  <article
                    data-product-card
                    className={`h-full ${layout === "list" ? "grid gap-5 border-t border-[#D4DCDF] pt-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-7" : "flex flex-col"}`}
                  >
                    <Link
                      href={productHref}
                      className={imageClass}
                      aria-label={`Ver ${product.title}`}
                    >
                      <ProductPhoto product={product} sizes={imageSizes} />
                    </Link>
                    <div
                      className={`flex flex-1 flex-col ${layout === "list" ? "py-1" : "mt-4 border-t border-[#D4DCDF] pt-4"}`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#527392]">
                          {category?.title ?? "Creaciones W’ke"}
                        </p>
                        <span
                          className="font-serif text-lg italic text-[#D92F36]"
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-2 break-words font-serif text-[25px] leading-tight tracking-[-0.02em] text-[#102B50]">
                        <Link href={productHref} className="hover:underline">
                          {product.title}
                        </Link>
                      </h3>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#527392]">
                        {product.description ||
                          "Una creación de nuestra familia, inspirada en el territorio."}
                      </p>
                      <div className="mt-auto pt-5">
                        <p
                          className={`text-[#102B50] ${product.price ? "font-serif text-2xl" : "text-sm font-medium"}`}
                        >
                          {product.price
                            ? currency(product.price)
                            : "Precio por confirmar"}
                        </p>
                        {product.availableForSale !== null ? (
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#527392]">
                            {product.availableForSale ? (
                              <Check aria-hidden="true" className="size-3.5" />
                            ) : null}
                            {product.availableForSale
                              ? "Disponible"
                              : "Agotado"}
                          </p>
                        ) : null}
                        <Link
                          href={productHref}
                          className="mt-4 flex min-h-11 items-center justify-between gap-3 border-t border-[#D4DCDF] pt-3 text-xs font-semibold text-[#102B50] transition-colors hover:text-[#D92F36]"
                        >
                          Ver producto{" "}
                          <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                        <CartButton product={product} />
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="border-y border-[#D4DCDF] px-6 py-16 text-center sm:py-20">
            <Search
              aria-hidden="true"
              className="mx-auto size-9 stroke-[1.25] text-[#527392]"
            />
            <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
              {products.length
                ? "Probemos otra búsqueda"
                : "Estamos preparando el catálogo"}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#466581] sm:text-base sm:leading-8">
              {products.length
                ? "No encontramos productos con esa combinación de filtros. Puedes cambiarlos o volver a ver toda la colección."
                : "Los productos aparecerán aquí en cuanto estén publicados en la tienda."}
            </p>
            {filterCount > 0 ? (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-7 min-h-11 bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#B9252B]"
              >
                Ver todos los productos
              </button>
            ) : null}
          </div>
        )}
        <aside className="mt-16 grid gap-7 border-t border-[#D4DCDF] pt-8 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-12 lg:mt-20">
          <figure>
            <div className="relative min-h-72 bg-[#EDE8DD] md:min-h-[390px]">
              <Image
                src={craftImage}
                alt="Detalle de un canasto artesanal tejido a mano"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[10px] tracking-[0.12em] text-[#527392]">
              Detalle de un tejido artesanal
            </figcaption>
          </figure>
          <div className="flex flex-col justify-center py-3 md:py-8">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527392]">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Más allá del catálogo
            </p>
            <h2 className="mt-4 max-w-lg font-serif text-[clamp(2.2rem,4vw,4.25rem)] leading-[0.98] tracking-[-0.04em]">
              Cada pieza tiene una historia.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#466581] sm:text-base">
              Conoce a la familia, el territorio y los saberes que inspiran lo
              que compartimos en W’ke.
            </p>
            <Link
              href="/nuestra_historia"
              className="mt-7 inline-flex min-h-11 w-fit items-center gap-3 border-b border-[#D92F36] text-xs font-semibold uppercase tracking-[0.08em] text-[#102B50] transition-colors hover:text-[#D92F36]"
            >
              Nuestra historia{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
