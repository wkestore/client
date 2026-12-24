import {
  ArrowRight,
  ArrowUpRight,
  Hand,
  MountainSnow,
  Palette,
} from "lucide-react";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";

type ArtSectionProps = {
  mainImage: ImageProps["src"];
  gallery: { src: ImageProps["src"]; alt: string }[];
  landscapeImage: ImageProps["src"];
  visualStyle?: "standard" | "editorial";
};

const values = [
  { label: "Obras\noriginales", Icon: Palette },
  { label: "Inspiración\ndel territorio", Icon: MountainSnow },
  { label: "Expresión\ncultural", Icon: Hand },
];

const editorialGridLayout = [
  "col-span-2 row-span-2 lg:col-span-5 lg:row-span-3",
  "col-span-1 row-span-1 lg:col-span-4 lg:row-span-2",
  "col-span-1 row-span-1 lg:col-span-3 lg:row-span-2",
  "col-span-2 row-span-1 lg:col-span-7 lg:row-span-1",
];

export function ArtSection({
  mainImage,
  gallery,
  landscapeImage,
  visualStyle = "standard",
}: ArtSectionProps) {
  if (visualStyle === "editorial") {
    return (
      <section
        aria-labelledby="home-art-heading"
        className="bg-[#FAF8F4] px-6 py-10 text-[#102B50] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
      >
        <div className="mx-auto max-w-[1440px]">
          <header className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-end lg:gap-14">
            <div className="min-w-0">
              <p className="home-eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
                Arte y creación
              </p>
              <h2
                id="home-art-heading"
                className="home-section-title mt-5 max-w-[620px]"
              >
                El trabajo artístico de Thomas Queta.
              </h2>
            </div>
            <div className="max-w-[560px] lg:justify-self-end">
              <p className="home-body mt-5 max-w-[560px]">
                Un espacio para acercarse al trabajo artístico de Thomas Queta
                y a las obras que él decida compartir en la sección de arte.
              </p>
              <Link
                href="/arte"
                className="home-action mt-6 inline-flex min-h-12 items-center gap-4 border-b border-[#A7B7C6] transition-colors hover:border-[#D92F36] hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92F36]"
              >
                Explorar arte
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </header>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4DCDF] pt-4 sm:mt-10">
            <p className="home-caption font-semibold">
              Referencias visuales de W’ke
            </p>
            <p className="home-body">
              Naturaleza, tejido y preparaciones botánicas
            </p>
          </div>

          <div className="grid grid-cols-2 auto-rows-[145px] gap-3 sm:auto-rows-[190px] sm:gap-4 lg:grid-cols-12 lg:auto-rows-[135px] lg:gap-4">
            {gallery.map(({ src, alt }, index) => (
              <Link
                key={alt}
                href="/arte"
                aria-label={`Explorar arte: ${alt}`}
                className={`group relative block min-w-0 overflow-hidden bg-[#E9E4D9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D92F36] ${editorialGridLayout[index % editorialGridLayout.length]}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-3 right-3 grid size-9 place-items-center bg-[#FAF8F4]/95 text-[#102B50] transition-colors group-hover:bg-[#D92F36] group-hover:text-white">
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#FAF8F4] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="grid min-w-0 overflow-hidden bg-[#FEFDFC] lg:col-span-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:px-8 xl:px-12">
            <p className="font-serif text-xs font-bold uppercase tracking-[0.22em] text-[#52789E] sm:text-sm">
              Arte y creación
            </p>
            <div className="mt-4 h-[3px] w-[82px] bg-[#F13D43]" />
            <h2 className="mt-5 font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#102B50]">
              El trabajo artístico de Thomas Queta.
            </h2>
            <p className="mt-5 text-base leading-[1.5] text-[#607C9D] sm:text-lg">
              Conoce una selección del trabajo artístico de Thomas Queta y las
              obras que él decide presentar en este espacio. Cada pieza refleja
              la relación con el territorio, la naturaleza y la identidad
              cultural desde su propia mirada.
            </p>
            <Link
              href="/arte"
              className="mt-7 inline-flex min-h-12 w-fit items-center justify-center gap-4 bg-[#F13D43] px-7 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#D92F36] sm:text-sm"
            >
              Explorar arte <span aria-hidden="true">→</span>
            </Link>

            <ul className="mt-8 grid grid-cols-3">
              {values.map(({ label, Icon }, index) => (
                <li
                  key={label}
                  className={`flex min-h-[90px] flex-col items-center justify-center px-1 text-center ${index > 0 ? "border-l border-[#9BB5D0]" : ""}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="mb-2 h-8 w-8 stroke-[1.55] text-[#1680EB] sm:h-9 sm:w-9"
                  />
                  <span className="whitespace-pre-line font-serif text-[9px] font-bold uppercase leading-[1.4] tracking-[0.12em] text-[#244A70] sm:text-[11px]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[300px] sm:min-h-[440px] lg:min-h-full">
            <Image
              src={mainImage}
              alt="Canasto artesanal tejido a mano"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-2 lg:grid-cols-1">
          {gallery.map(({ src, alt }) => (
            <div
              key={alt}
              className="relative aspect-[1.15] overflow-hidden bg-[#EAE5D9] lg:aspect-[1.08]"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 15vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="relative min-h-[140px] overflow-hidden border border-[#B9C8D7] bg-[#FEFDFC] sm:col-span-1 lg:col-span-3">
          <Image
            src={landscapeImage}
            alt="Paisaje del territorio al atardecer"
            fill
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="object-cover"
          />
        </div>

        <blockquote className="flex min-h-[140px] items-center border border-[#B9C8D7] bg-[#FEFDFC] px-6 py-5 sm:col-span-3 sm:px-8 lg:col-span-7 lg:px-10">
          <span
            aria-hidden="true"
            className="mr-4 self-start font-serif text-4xl leading-none text-[#1680EB]"
          >
            “
          </span>
          <div>
            <p className="max-w-[680px] font-serif text-xl italic leading-tight text-[#244A70] sm:text-2xl">
              El arte también es una forma de cuidar la vida y mantener viva
              nuestra historia.
            </p>
            <div className="mt-4 h-[2px] w-12 bg-[#1680EB]" />
          </div>
        </blockquote>

        <div className="flex min-h-[140px] items-center border border-[#B9C8D7] bg-[#FEFDFC] px-6 py-5 lg:col-span-2">
          <div className="border-l-2 border-[#7DA4CE] pl-4 font-serif text-[11px] font-bold uppercase leading-[1.9] tracking-[0.16em] text-[#244A70]">
            Arte
            <br />
            Naturaleza
            <br />
            Territorio
            <br />
            Identidad
            <div className="mt-2 h-[2px] w-10 bg-[#7DA4CE]" />
          </div>
        </div>
      </div>
    </section>
  );
}
