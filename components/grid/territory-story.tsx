import { ArrowRight, Leaf, MountainSnow, Sprout, Waves } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CategoryCard, type CategoryCardProps } from "./category-card";

type TerritoryStoryProps = {
  cards: CategoryCardProps[];
  image: Parameters<typeof Image>[0]["src"];
  imageAlt: string;
  visualStyle?: "standard" | "editorial";
};

export function TerritoryStory({
  cards,
  image,
  imageAlt,
  visualStyle = "standard",
}: TerritoryStoryProps) {
  const isEditorial = visualStyle === "editorial";

  if (isEditorial) {
    return (
      <section
        aria-labelledby="territory-heading"
        className="border-y border-[#D4DCDF] bg-[#F1EDE4] px-6 py-10 text-[#102B50] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <figure className="order-first m-0 min-w-0 lg:order-last">
              <div className="relative aspect-[3/2] overflow-hidden bg-[#E9E4D9]">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1440px) 680px, (min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[65%_center]"
                />
              </div>
              <figcaption className="home-caption mt-3">
                Naturaleza y vida en el territorio
              </figcaption>
            </figure>

            <div className="min-w-0 lg:py-6">
              <p className="home-eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
                Territorio y cultura
              </p>
              <h2
                id="territory-heading"
                className="home-section-title mt-5 max-w-[600px]"
              >
                Una historia contada por quienes la viven.
              </h2>
              <p className="home-body mt-5 max-w-[560px]">
                La identidad Cofán y la relación con el territorio son parte de
                la historia de W’ke. Compartimos este espacio desde la voz de
                la familia, con respeto por los conocimientos y las expresiones
                que deben permanecer reservados.
              </p>
              <Link
                href="/nuestra-historia"
                className="home-action mt-6 inline-flex min-h-12 items-center gap-4 border-b border-[#A7B7C6] transition-colors hover:border-[#D92F36] hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92F36]"
              >
                Conocer nuestra historia
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-x-9">
            {cards.map(({ href, title, description, icon: Icon }, index) => (
              <Link
                key={title}
                href={href}
                className="group border-t border-[#BFCBD6] pt-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92F36] sm:pt-5"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    aria-hidden="true"
                    className="size-6 stroke-[1.3] text-[#52789E]"
                  />
                  <span className="font-serif text-sm italic text-[#466581]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="home-module-title mt-4">
                  {title}
                </h3>
                <p className="home-body mt-2">
                  {description}
                </p>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-3 size-4 text-[#D92F36] transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#FAF8F4] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div className="relative min-h-[260px] overflow-hidden sm:min-h-[360px] lg:min-h-[420px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="max-w-[640px] py-2 lg:py-8">
            <p className="font-serif text-xs font-bold uppercase tracking-[0.22em] text-[#52789E] sm:text-sm">
              Territorio y cultura
            </p>
            <div className="mt-4 h-[3px] w-[82px] bg-[#F13D43]" />
            <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#102B50]">
              Una historia contada por quienes la viven.
            </h2>
            <p className="mt-5 max-w-[560px] text-base leading-[1.55] text-[#607C9D] sm:text-lg">
              La identidad Cofán y la relación con el territorio son parte de la
              historia de W’ke. Compartimos este espacio desde la voz de la
              familia, con respeto por los conocimientos y las expresiones que
              deben permanecer reservados.
            </p>
            <Link
              href="/nuestra-historia"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-4 bg-[#F13D43] px-7 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#d92f36] sm:text-sm"
            >
              Conocer nuestra historia <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-3">
          {cards.map((card) => (
            <CategoryCard key={card.title} {...card} showDivider />
          ))}
        </div>
      </div>
    </section>
  );
}

export const territoryStoryCards: CategoryCardProps[] = [
  {
    href: "/nuestra-historia",
    imageAlt: "Hojas del territorio",
    title: "Territorio vivo",
    description: "La naturaleza guía nuestro camino.",
    icon: Leaf,
  },
  {
    href: "/nuestra-historia",
    imageAlt: "Tejido artesanal hecho a mano",
    title: "Saberes ancestrales",
    description: "Conocimientos que se mantienen vivos.",
    icon: MountainSnow,
  },
  {
    href: "/nuestra-historia",
    imageAlt: "Plantas del territorio",
    title: "Plantas del territorio",
    description: "Una relación de respeto y cuidado.",
    icon: Sprout,
  },
  {
    href: "/nuestra-historia",
    imageAlt: "Agua corriendo entre las piedras del río",
    title: "Ríos y vida",
    description: "El territorio como fuente de equilibrio.",
    icon: Waves,
  },
];
