import { ArrowDown, ArrowRight, ArrowUpRight, Palette } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "lib/shopify/types";
import ArtExplorer from "./art-explorer";
import ArtNavigation from "./art-navigation";
import plantsImage from "../../assets/images/arte-hero-naturaleza.webp";
import craftsImage from "../../assets/images/arte-hero-trama.webp";

function formatArtPrice(amount: string, currencyCode: string) {
  const price = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: currencyCode,
    currencyDisplay: "narrowSymbol",
  }).format(Number(amount));
  return `${price} ${currencyCode}`;
}

export default function ArtPage({
  title,
  body,
  artworks,
}: {
  title?: string;
  body?: string;
  artworks: Product[];
}) {
  const hasAvailableArtworks = artworks.some(
    (artwork) => artwork.availableForSale,
  );

  return (
    <div
      id="arte-inicio"
      className="overflow-x-clip bg-[#FAF8F4] text-[#102B50] [color-scheme:light]"
    >
      <header className="mx-auto max-w-[1600px] px-6 pt-6 sm:px-10 sm:pt-8 lg:px-14 2xl:px-20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C7D0D8] pb-5">
          <nav
            aria-label="Ruta de navegación"
            className="flex items-center gap-2 text-xs text-[#466581]"
          >
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Arte</span>
          </nav>
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#466581] sm:text-[10px]">
            W’ke / Cuaderno de miradas
          </span>
        </div>
        <div className="grid items-center gap-8 pb-12 pt-10 sm:gap-10 sm:pb-16 sm:pt-14 lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:pb-20 lg:pt-12">
          <div className="min-w-0 lg:py-10">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#466581]">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Arte y creación
            </p>
            <h1 className="mt-6 max-w-[650px] break-words font-serif text-[clamp(3.25rem,6.2vw,5rem)] leading-[0.96] tracking-[-0.045em]">
              {title || (
                <>
                  El arte de <span className="italic text-[#52789E]">mirar.</span>
                </>
              )}
            </h1>
            <p className="mt-7 font-serif text-xl italic text-[#466581] sm:mt-8 sm:text-2xl">
              La mirada de Thomas Queta.
            </p>
            <p className="mt-4 max-w-[430px] text-sm leading-7 text-[#466581] sm:text-base sm:leading-8">
              Naturaleza, memoria y formas de expresión. Un espacio para
              detenerse en los detalles y conocer lo que decide compartir.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 sm:mt-10">
              <a
                href="#galeria"
                className="inline-flex min-h-[52px] items-center gap-5 bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#BD252C]"
              >
                {hasAvailableArtworks
                  ? "Ver obras disponibles"
                  : artworks.length
                    ? "Ver obras"
                    : "Ver próximas obras"}{" "}
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#miradas"
                className="inline-flex min-h-11 items-center gap-3 border-b border-[#A8B8C8] text-xs font-semibold"
              >
                Explorar referencias{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <figure className="relative m-0 min-w-0">
            <div className="grid grid-cols-[1.35fr_0.75fr] items-end gap-3 sm:gap-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EDE8DD]">
                <Image
                  src={plantsImage}
                  alt="Fotografía de referencia de hojas y flor roja"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 70vw"
                  className="object-cover object-[65%_center]"
                />
              </div>
              <div className="relative mb-[13%] aspect-[3/4] overflow-hidden bg-[#EDE8DD]">
                <Image
                  src={craftsImage}
                  alt="Fotografía de referencia de trama artesanal"
                  fill
                  sizes="(min-width: 1024px) 22vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-[#D4D9D8] pt-3 text-[9px] uppercase leading-5 tracking-[0.12em] text-[#466581] sm:text-[10px]">
              <span>Forma / color / textura</span>
              <span className="max-w-[230px] text-right">
                Referencias visuales de W’ke
              </span>
            </figcaption>
          </figure>
        </div>
      </header>

      <ArtNavigation />

      <section
        id="artista"
        aria-labelledby="artist-heading"
        className="scroll-mt-[132px] border-y border-[#D4DCDF] bg-[#FAF8F4]"
      >
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-14 lg:py-20">
          <div className="lg:pt-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581]">
              01 / La mirada
            </p>
            <h2
              id="artist-heading"
              className="mt-5 font-serif text-[clamp(3rem,5vw,5rem)] leading-[0.98] tracking-[-0.05em]"
            >
              Thomas <br />
              <span className="italic text-[#52789E]">Queta.</span>
            </h2>
            <div aria-hidden="true" className="mt-7 h-px w-16 bg-[#D92F36]" />
            <p className="mt-4 font-serif text-lg italic text-[#466581]">
              Arte y creación en W’ke
            </p>
          </div>
          <div className="lg:pt-3">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#466581]">
              Una presentación
            </p>
            {body?.trim() ? (
              <div
                className="prose min-w-0 max-w-[760px] text-[#466581] prose-headings:break-words prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-headings:text-[#102B50] prose-p:leading-8 prose-a:text-[#102B50] prose-a:underline prose-strong:text-[#102B50] prose-img:max-w-full prose-table:block prose-table:overflow-x-auto [&_iframe]:max-w-full"
                dangerouslySetInnerHTML={{ __html: body }}
              />
            ) : (
              <>
                <p className="max-w-[700px] font-serif text-[clamp(1.65rem,2.5vw,2.35rem)] leading-[1.28] tracking-[-0.03em]">
                  Thomas Queta es el artista cuyo trabajo forma parte de W’ke.
                </p>
                <p className="mt-5 max-w-[620px] text-sm leading-8 text-[#466581] sm:text-base">
                  Su mirada se acerca a la naturaleza, el territorio y la
                  identidad cultural, y encuentra en las formas, los colores y
                  las texturas un punto de partida para crear. Observar con
                  atención es parte de ese recorrido: reconocer los detalles del
                  entorno y darles lugar en una expresión propia.
                </p>
                <p className="mt-4 max-w-[620px] text-sm leading-8 text-[#466581] sm:text-base">
                  Este espacio acompaña las obras que Thomas decide compartir y
                  los datos que elige publicar sobre ellas. Cada pieza abre una
                  manera distinta de acercarse a su trabajo, manteniendo
                  presentes el contexto y los vínculos que la rodean. La
                  presentación crecerá junto con la selección, respetando la voz
                  del artista y la información disponible.
                </p>
              </>
            )}
            <Link
              href="/nuestra_historia"
              className="mt-7 inline-flex min-h-12 items-center gap-5 border-b border-[#A7B7C6] text-xs font-semibold transition-colors hover:border-[#D92F36] hover:text-[#D92F36]"
            >
              Conocer la historia de W’ke
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="galeria"
        aria-labelledby="gallery-heading"
        className="scroll-mt-[132px] border-y border-[#D4DCDF] bg-[#F1EDE4] text-[#102B50]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start sm:gap-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581]">
                02 / Las obras
              </p>
              <h2
                id="gallery-heading"
                className="mt-5 font-serif text-[clamp(2.5rem,4.8vw,4.75rem)] leading-[1.04] tracking-[-0.045em]"
              >
                Una voz. <br />
                <span className="italic text-[#52789E]">Muchas formas.</span>
              </h2>
            </div>
            {artworks.length ? (
              <p className="max-w-[420px] text-sm leading-7 text-[#466581] sm:pt-16">
                Obras seleccionadas por Thomas Queta. Cada ficha reúne la
                imagen, los detalles y la disponibilidad publicados para esa
                pieza.
              </p>
            ) : (
              <div className="max-w-[460px] sm:pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#466581]">
                  Selección en preparación
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">
                  Las obras originales tendrán su propio espacio.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#466581]">
                  Aquí encontrarás cada pieza con su imagen, descripción y
                  disponibilidad. Mientras tanto, puedes recorrer las
                  referencias que inspiran esta mirada.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                  <a
                    href="#miradas"
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold underline underline-offset-4"
                  >
                    Explorar el cuaderno{" "}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                  <Link
                    href="/tienda"
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#466581] underline underline-offset-4 hover:text-[#D92F36]"
                  >
                    Conocer la tienda{" "}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
          {artworks.length ? (
            <ul className="mt-9 grid gap-x-7 gap-y-12 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-9">
              {artworks.map((artwork, index) => (
                <li key={artwork.id}>
                  <article className="flex h-full flex-col">
                    <Link
                      href={`/product/${artwork.handle}?source=arte`}
                      aria-label={`Ver ${artwork.title}`}
                      className="group relative block aspect-[4/5] overflow-hidden bg-[#E9E4DA]"
                    >
                      {artwork.featuredImage?.url ? (
                        <Image
                          src={artwork.featuredImage.url}
                          alt={artwork.featuredImage.altText || artwork.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-contain p-4 transition-transform duration-500 motion-safe:group-hover:scale-[1.025] sm:p-6"
                        />
                      ) : (
                        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#466581]">
                          <Palette
                            aria-hidden="true"
                            className="size-10 stroke-1"
                          />
                          <span className="text-xs">Imagen por venir</span>
                        </span>
                      )}
                      <span className="absolute bottom-4 right-4 grid size-10 place-items-center bg-[#FAF8F4] text-[#102B50] transition-colors group-hover:bg-[#D92F36] group-hover:text-white">
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col pt-5">
                      <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#466581]">
                        Obra / {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 break-words font-serif text-2xl leading-tight sm:text-3xl">
                        <Link
                          href={`/product/${artwork.handle}?source=arte`}
                          className="hover:underline"
                        >
                          {artwork.title}
                        </Link>
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[#C8D1D9] pb-4">
                        <p className="font-serif text-lg text-[#102B50] sm:text-xl">
                          {formatArtPrice(
                            artwork.priceRange.minVariantPrice.amount,
                            artwork.priceRange.minVariantPrice.currencyCode,
                          )}
                          {artwork.priceRange.minVariantPrice.amount !==
                            artwork.priceRange.maxVariantPrice.amount &&
                            ` – ${formatArtPrice(
                              artwork.priceRange.maxVariantPrice.amount,
                              artwork.priceRange.maxVariantPrice.currencyCode,
                            )}`}
                        </p>
                        <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.08em] text-[#466581]">
                          <span
                            aria-hidden="true"
                            className={`size-1.5 rounded-full ${artwork.availableForSale ? "bg-[#52784B]" : "bg-[#9B8D79]"}`}
                          />
                          {artwork.availableForSale ? "Disponible" : "Agotada"}
                        </span>
                      </div>
                      {artwork.description ? (
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#466581]">
                          {artwork.description}
                        </p>
                      ) : null}
                      <Link
                        href={`/product/${artwork.handle}?source=arte`}
                        className="mt-auto flex min-h-11 items-center justify-between gap-4 border-b border-[#A7B7C6] pt-3 text-xs font-semibold transition-colors hover:border-[#D92F36] hover:text-[#D92F36]"
                      >
                        <span className="pt-2">Ver obra</span>{" "}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 grid border-t border-[#BFCBD6] sm:grid-cols-3 sm:gap-6">
              {[
                {
                  number: "01",
                  title: "Naturaleza",
                  text: "Observar los colores, las formas y las texturas del entorno.",
                },
                {
                  number: "02",
                  title: "Memoria",
                  text: "Reconocer las historias y los saberes ligados al territorio.",
                },
                {
                  number: "03",
                  title: "Expresión",
                  text: "Dar espacio a una voz propia, pieza a pieza.",
                },
              ].map((theme) => (
                <article
                  key={theme.number}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-[#BFCBD6] py-5 sm:block sm:border-b-0 sm:py-6"
                >
                  <span className="pt-1 font-serif text-sm italic text-[#52789E] sm:block">
                    {theme.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl text-[#102B50]">
                      {theme.title}
                    </h3>
                    <p className="mt-2 max-w-[340px] text-sm leading-6 text-[#466581]">
                      {theme.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="miradas"
        aria-labelledby="explorer-heading"
        className="scroll-mt-[132px] border-y border-[#D4DCDF] bg-[#F1EDE4]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="grid gap-5 lg:grid-cols-[1.5fr_0.75fr] lg:gap-12">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581]">
                03 / Referencias visuales
              </p>
              <h2
                id="explorer-heading"
                className="mt-5 font-serif text-[clamp(2.75rem,5.3vw,5.1rem)] leading-[1.02] tracking-[-0.05em]"
              >
                Todo empieza <br />
                <span className="italic text-[#52789E]">por mirar.</span>
              </h2>
            </div>
            <div className="max-w-[440px] self-end lg:pb-2">
              <p className="font-serif text-xl italic leading-snug text-[#466581] sm:text-2xl">
                Un cuaderno para observar de cerca.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#466581]">
                Plantas, tejido y gráfica botánica reúnen formas, colores y
                texturas de W’ke. Son referencias visuales, no obras de Thomas
                ni piezas a la venta.
              </p>
            </div>
          </div>
          <ArtExplorer />
        </div>
      </section>

      <section
        aria-labelledby="art-outro-heading"
        className="border-t border-[#C7D0D8] bg-[#EDE7DA]"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-7 px-6 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:gap-12 lg:px-14">
          <h2
            id="art-outro-heading"
            className="max-w-[750px] font-serif text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[1.05] tracking-[-0.045em]"
          >
            Hay historias que <br />
            <span className="italic text-[#52789E]">
              se cuentan con las manos.
            </span>
          </h2>
          <Link
            href="/tienda"
            className="inline-flex min-h-12 items-center gap-7 bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#BD252C]"
          >
            Explorar las creaciones{" "}
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
}
