import { ArrowRight, type LucideIcon } from "lucide-react";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";

export type CategoryCardProps = {
  href: string;
  image?: ImageProps["src"];
  imageAlt: string;
  title: string;
  description: string;
  icon: LucideIcon;
  showDivider?: boolean;
  visualStyle?: "standard" | "editorial";
};

export function CategoryCard({
  href,
  image,
  imageAlt,
  title,
  description,
  icon: Icon,
  showDivider = false,
  visualStyle = "standard",
}: CategoryCardProps) {
  const isEditorial = visualStyle === "editorial";

  return (
    <Link
      href={href}
      className={
        isEditorial
          ? "group block min-w-0 text-[#102B50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92F36]"
          : "group block overflow-hidden border border-[#D9E0E7] bg-[#FEFDFC] transition-colors hover:border-[#9BB5D0]"
      }
    >
      <div
        className={
          isEditorial
            ? "relative aspect-[3/2] w-full overflow-hidden bg-[#E9E4D9]"
            : "relative h-[140px] w-full overflow-hidden sm:h-[165px]"
        }
      >
        {image ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center ${isEditorial ? "bg-[linear-gradient(135deg,#EDE8DD,#D7DDCC,#AAB79A)]" : "bg-[linear-gradient(135deg,#E8E3D4,#C4D2B5,#829665)]"}`}
          >
            <Icon
              className={`h-12 w-12 stroke-[1.2] ${isEditorial ? "text-[#52789E]" : "text-white/75"}`}
            />
          </div>
        )}
      </div>

      {isEditorial ? (
        <div className="mt-4 border-t border-[#BFCBD6] pt-4 sm:mt-5 sm:pt-5">
          <div className="flex items-center justify-between">
            <Icon
              aria-hidden="true"
              className="size-6 stroke-[1.3] text-[#52789E]"
            />
            <ArrowRight
              aria-hidden="true"
              className="size-5 text-[#D92F36] transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
          <h3 className="home-module-title mt-4">
            {title}
          </h3>
          <p className="home-body mt-2 max-w-[420px]">
            {description}
          </p>
        </div>
      ) : (
        <div className="grid min-h-[108px] grid-cols-[40px_minmax(0,1fr)_24px] items-center gap-3 px-4 py-4 sm:grid-cols-[48px_minmax(0,1fr)_28px] sm:gap-4 sm:px-5">
          <Icon
            aria-hidden="true"
            className="h-9 w-9 stroke-[1.6] text-[#1680EB] sm:h-10 sm:w-10"
          />

          <div
            className={`min-w-0 ${showDivider ? "border-l border-[#B9C8D7] pl-3 sm:pl-4" : ""}`}
          >
            <h3 className="font-serif text-[12px] font-bold uppercase leading-tight tracking-[0.16em] text-[#244A70] sm:text-[13px]">
              {title}
            </h3>
            <p className="mt-2 font-serif text-sm leading-[1.35] text-[#607C9D] sm:text-base">
              {description}
            </p>
          </div>

          <ArrowRight
            aria-hidden="true"
            className="h-6 w-6 stroke-[1.8] text-[#F13D43] transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      )}
    </Link>
  );
}
