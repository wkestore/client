import { Hand, Heart, Leaf, MountainSnow } from "lucide-react";
import Image, { type ImageProps } from "next/image";

const values = [
  { title: "Plantas", detail: "naturales", Icon: Leaf },
  { title: "Saberes", detail: "ancestrales", Icon: MountainSnow },
  { title: "Hecho por", detail: "manos locales", Icon: Hand },
  { title: "Cuidado por", detail: "la naturaleza", Icon: Heart },
];

export function StoreTerritoryBanner({
  image,
}: {
  image: ImageProps["src"];
}) {
  return (
    <section className="relative mx-auto my-10 w-[calc(100%-2rem)] max-w-[1536px] overflow-hidden border border-[#AFC4DA] bg-[#FAF8F4] sm:my-14 sm:w-[calc(100%-4rem)] lg:my-16">
      <div className="relative z-10 px-5 py-6 sm:px-8 sm:py-8 lg:w-[68%] lg:px-9 lg:py-7">
        <p className="font-serif text-xs font-bold uppercase tracking-[0.18em] text-[#1680EB] sm:text-sm">
          Explora todo nuestro catálogo
        </p>
        <div className="mt-2 h-[3px] w-16 bg-[#F13D43]" />
        <h2 className="mt-2 max-w-[800px] font-serif text-[clamp(1.8rem,3.2vw,3rem)] font-semibold leading-tight tracking-[-0.035em] text-[#102B50]">
          Más que productos, una conexión con el territorio
        </h2>

        <ul className="mt-6 grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:gap-y-0">
          {values.map(({ title, detail, Icon }, index) => (
            <li
              key={title}
              className={`flex items-center gap-3 px-2 sm:px-4 ${index > 0 ? "sm:border-l sm:border-[#B9C8D7]" : "sm:pl-0"}`}
            >
              <Icon
                aria-hidden="true"
                className="h-8 w-8 shrink-0 stroke-[1.6] text-[#1680EB] sm:h-9 sm:w-9"
              />
              <span className="font-serif text-xs leading-tight text-[#244A70] sm:text-sm">
                <strong className="block font-semibold">{title}</strong>
                <span>{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-h-[150px] sm:min-h-[190px] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%]">
        <Image
          src={image}
          alt="Paisaje de río y selva del territorio"
          fill
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,#faf8f4_0%,rgba(250,248,244,0.88)_12%,rgba(250,248,244,0.18)_45%,transparent_68%)] lg:block"
        />
      </div>
    </section>
  );
}
