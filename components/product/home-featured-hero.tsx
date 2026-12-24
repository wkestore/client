import { type LucideIcon } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import type { Product } from "lib/shopify/types";
import { HomeFeaturedPurchase } from "./home-featured-purchase";

type HomeFeaturedHeroProps = {
  href: string;
  image: ImageProps["src"];
  title?: string;
  description?: string;
  variants?: FeaturedProductVariant[];
  selectedVolume?: string;
  product?: Product;
  values: { label: string; Icon: LucideIcon }[];
};

export type FeaturedProductVariant = {
  volume: string;
  price: string;
  id?: string;
  availableForSale?: boolean;
};

const defaultVariants: FeaturedProductVariant[] = [
  { volume: "60 ml", price: "$40.000 COP" },
  { volume: "120 ml", price: "$80.000 COP" },
];

export function HomeFeaturedHero({
  href,
  image,
  title = "Riego medicinal W’ke",
  description = "Una preparación botánica inspirada en el territorio y en los conocimientos tradicionales. Diseñada para acompañar momentos de conexión, bienestar y cuidado consciente.",
  variants = defaultVariants,
  selectedVolume = "120 ml",
  product,
  values,
}: HomeFeaturedHeroProps) {
  return (
    <section
      aria-labelledby="home-heading"
      className="bg-[#FAF8F4] text-[#102B50] [color-scheme:light]"
    >
      <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-5 sm:px-10 sm:pb-10 sm:pt-8 lg:px-14 lg:pb-12 2xl:px-20">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <figure className="order-first m-0 min-w-0 lg:order-last">
            <div className="relative aspect-[4/3] overflow-hidden rounded-tl-[90px] bg-[#E9E4D9] sm:rounded-tl-[130px] lg:rounded-tl-[160px]">
              <Image
                src={image}
                alt={title}
                fill
                priority
                sizes="(min-width: 1600px) 760px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="home-caption mt-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-[#D92F36]" />
              La naturaleza, presente en lo que creamos
            </figcaption>
          </figure>

          <div className="min-w-0 py-1 lg:py-8">
            <p className="home-eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Producto destacado · W’ke
            </p>
            <h1
              id="home-heading"
              className="home-display-title mt-5 break-words"
            >
              {title}
            </h1>
            <p className="home-subtitle mt-4">
              Un vínculo vivo con el territorio.
            </p>
            <p className="home-body mt-5 max-w-[470px]">{description}</p>

            <HomeFeaturedPurchase
              href={href}
              variants={variants}
              selectedVolume={selectedVolume}
              product={product}
            />
          </div>
        </div>

        <ul className="mt-9 grid grid-cols-3 gap-3 sm:mt-11 sm:gap-6 lg:mt-12">
          {values.map(({ label, Icon }) => (
            <li
              key={label}
              className="border-t border-[#D4DCDF] pt-3 text-center sm:flex sm:items-center sm:justify-center sm:gap-3 sm:pt-4"
            >
              <Icon
                aria-hidden="true"
                className="mx-auto mb-2 size-5 shrink-0 stroke-[1.3] text-[#52789E] sm:mx-0 sm:mb-0 sm:size-6"
              />
              <span className="home-value whitespace-pre-line">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
