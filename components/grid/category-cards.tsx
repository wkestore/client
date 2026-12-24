import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryCard, type CategoryCardProps } from "./category-card";

type CategoryCardsProps = {
  items: CategoryCardProps[];
  allProductsHref?: string;
  visualStyle?: "standard" | "editorial";
};

export function CategoryCards({
  items,
  allProductsHref = "/tienda",
  visualStyle = "standard",
}: CategoryCardsProps) {
  return (
    <section
      aria-label="Explora nuestras categorías"
      className={`w-full bg-[#FAF8F4] ${visualStyle === "editorial" ? "py-10 sm:py-14 lg:py-16" : "py-5 sm:py-7 lg:py-8"}`}
    >
      <div
        className={`mx-auto grid w-full grid-cols-1 px-6 sm:grid-cols-2 sm:px-10 lg:px-14 xl:grid-cols-3 ${visualStyle === "editorial" ? "max-w-[1440px] gap-x-7 gap-y-10 sm:gap-x-8 lg:gap-x-10 lg:gap-y-12" : "max-w-[1600px] gap-4 lg:gap-5"}`}
      >
        {items.map((item) => (
          <CategoryCard key={item.title} {...item} visualStyle={visualStyle} />
        ))}
      </div>

      <div
        className={`flex justify-center px-6 sm:px-10 lg:px-14 ${visualStyle === "editorial" ? "mx-auto mt-10 max-w-[1440px] border-t border-[#D4DCDF] pt-6 sm:mt-12" : "mt-6 sm:mt-7"}`}
      >
        {visualStyle === "editorial" ? (
          <Link
            href={allProductsHref}
            className="home-action inline-flex min-h-12 items-center gap-4 border-b border-[#A7B7C6] text-[#102B50] transition-colors hover:border-[#D92F36] hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92F36]"
          >
            Ver todos los productos
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        ) : (
          <Link
            href={allProductsHref}
            className="inline-flex min-h-12 w-full max-w-[390px] items-center justify-center gap-3 border border-[#52789E] bg-[#FEFDFC] px-6 text-center text-xs font-semibold uppercase tracking-[0.08em] text-[#52789E] transition-colors hover:bg-[#EAF2F8] focus-visible:ring-offset-[#FAF8F4] sm:min-h-[54px] sm:text-sm"
          >
            Ver todos los productos
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </Link>
        )}
      </div>
    </section>
  );
}
