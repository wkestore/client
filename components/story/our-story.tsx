import {
  ArrowDown,
  ArrowRight,
  Hand,
  Leaf,
  MountainSnow,
  Palette,
  Sprout,
  UserRoundGroup,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import plantsImage from "../../assets/images/historia-hero-plantas.webp";
import craftsImage from "../../assets/images/historia-manos-artesanas.webp";
import territoryImage from "../../assets/images/historia-territorio-arroyo.webp";

const pillars = [
  {
    number: "01",
    Icon: Leaf,
    title: "El territorio",
    description:
      "La naturaleza forma parte de nuestra vida y de lo que creamos. Las plantas y el territorio nos recuerdan la importancia del cuidado cotidiano.",
  },
  {
    number: "02",
    Icon: MountainSnow,
    title: "Los saberes",
    description:
      "La identidad Cofán y los conocimientos ancestrales son parte de nuestra historia. Los compartimos con respeto por aquello que debe permanecer reservado.",
  },
  {
    number: "03",
    Icon: UserRoundGroup,
    title: "La familia",
    description:
      "W’ke es un proyecto familiar. En las preparaciones botánicas, las artesanías y el arte se encuentran nuestras manos y la conexión con el territorio.",
  },
];

const creations = [
  {
    Icon: Sprout,
    title: "Plantas y preparaciones",
    description:
      "Una forma de acercarnos a la naturaleza desde el cuidado y la atención a lo cotidiano.",
    href: "/search?q=Plantas%20arom%C3%A1ticas",
    link: "Conocer las plantas",
  },
  {
    Icon: Hand,
    title: "Artesanías",
    description:
      "Piezas hechas con dedicación, donde el trabajo manual y la creatividad toman forma.",
    href: "/search?q=Artesan%C3%ADas",
    link: "Ver artesanías",
  },
  {
    Icon: Palette,
    title: "Arte",
    description:
      "Un espacio para explorar las expresiones artísticas y las miradas que dialogan con W’ke.",
    href: "/arte",
    link: "Explorar el arte",
  },
];

export default function OurStory({
  title,
  body,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className="overflow-hidden bg-[#FAF8F4] text-[#102B50] [color-scheme:light]">
      <header className="mx-auto max-w-[1600px] px-6 pb-10 pt-6 sm:px-10 sm:pb-14 sm:pt-9 lg:px-14 lg:pb-20 2xl:px-20">
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-2 text-xs text-[#466581]"
        >
          <Link href="/" className="hover:underline">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Nuestra historia</span>
        </nav>
        <div className="mt-9 grid items-center gap-10 sm:mt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="min-w-0 py-2 lg:py-10">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Familia, naturaleza y cultura
            </p>
            <h1 className="mt-6 break-words font-serif text-[clamp(3.25rem,6.5vw,6.5rem)] leading-[0.98] tracking-[-0.05em]">
              {title || "Nuestra historia"}
            </h1>
            <p className="mt-6 max-w-[510px] font-serif text-[clamp(1.65rem,2.7vw,2.5rem)] italic leading-tight text-[#466581]">
              Un vínculo vivo con el territorio.
            </p>
            <p className="mt-6 max-w-[450px] text-sm leading-7 text-[#466581] sm:text-base">
              La identidad Cofán y la relación con la naturaleza son parte de la
              historia de W’ke. Un proyecto familiar que se expresa a través de
              las plantas, las artesanías y el arte.
            </p>
            <a
              href="#nuestras-raices"
              className="mt-7 inline-flex min-h-12 items-center gap-5 border-b border-[#A7B7C6] text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:border-[#D92F36] hover:text-[#D92F36]"
            >
              Conoce nuestras raíces{" "}
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
          <figure className="m-0 min-w-0">
            <div className="relative aspect-[1.2] overflow-hidden rounded-tl-[100px] sm:aspect-[1.3] sm:rounded-tl-[150px] lg:aspect-[1.1]">
              <Image
                src={plantsImage}
                alt="Hojas verdes y una flor roja iluminadas por el sol"
                fill
                priority
                sizes="(min-width: 1600px) 710px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[65%_center]"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.12em] text-[#466581]">
              <Leaf
                aria-hidden="true"
                className="size-4 shrink-0 stroke-[1.3]"
              />
              La naturaleza, presente en lo que creamos
            </figcaption>
          </figure>
        </div>
      </header>

      <section
        id="nuestras-raices"
        aria-labelledby="roots-heading"
        className="scroll-mt-24 border-y border-[#D4DCDF] bg-[#F1EDE4]"
      >
        <div className="mx-auto grid max-w-[1440px] gap-7 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-14 lg:py-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
              Nuestras raíces
            </p>
            <h2
              id="roots-heading"
              className="mt-4 max-w-sm font-serif text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.08] tracking-[-0.035em]"
            >
              Una historia contada desde la familia.
            </h2>
          </div>
          {body?.trim() ? (
            <div
              className="prose max-w-none min-w-0 text-[#466581] prose-headings:break-words prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-headings:text-[#102B50] prose-p:leading-8 prose-a:text-[#102B50] prose-a:underline prose-strong:text-[#102B50] prose-img:max-w-full prose-table:block prose-table:overflow-x-auto [&_iframe]:max-w-full"
              dangerouslySetInnerHTML={{ __html: body }}
            />
          ) : (
            <div className="max-w-[710px] space-y-5 text-[15px] leading-8 text-[#466581] sm:text-base">
              <p>
                W’ke es un proyecto familiar conectado con el territorio y con
                la identidad Cofán. Las plantas, las preparaciones botánicas,
                las artesanías y el arte son parte de lo que compartimos en este
                espacio.
              </p>
              <p>
                Cada creación refleja una relación con la naturaleza y con los
                saberes que forman parte de nuestra historia. Nos acercamos a
                ellos con respeto y cuidado, reconociendo que hay conocimientos
                y expresiones que deben permanecer reservados.
              </p>
              <p>
                Queremos que este lugar sea una forma de conocer nuestro trabajo
                y de acercarse a la historia de la familia, desde su propia voz.
              </p>
            </div>
          )}
        </div>
      </section>

      <section
        aria-labelledby="territory-heading"
        className="border-b border-[#D4DCDF] bg-[#FAF8F4]"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-14 lg:py-20">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Una relación que nos inspira
            </p>
            <h2
              id="territory-heading"
              className="mt-5 max-w-[500px] font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.04em]"
            >
              El territorio también vive en lo que hacemos.
            </h2>
            <p className="mt-5 max-w-[470px] text-sm leading-7 text-[#466581] sm:text-base">
              La naturaleza nos invita a observar, aprender y crear con cuidado.
              Esa conexión acompaña el trabajo de W’ke y se expresa, de distintas
              maneras, en las plantas, las artesanías y el arte que compartimos.
            </p>
          </div>
          <figure className="m-0 min-w-0">
            <div className="relative aspect-[1.5] overflow-hidden bg-[#EDE8DD]">
              <Image
                src={territoryImage}
                alt="Arroyo entre piedras y vegetación tropical, con luz suave filtrándose entre las hojas"
                sizes="(min-width: 1440px) 760px, (min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                fill
              />
            </div>
            <figcaption className="mt-3 text-[10px] uppercase tracking-[0.12em] text-[#466581]">
              La naturaleza, presente en lo que creamos
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="creations-heading"
        className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
              De la naturaleza a nuestras creaciones
            </p>
            <h2
              id="creations-heading"
              className="mt-4 max-w-[700px] font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.04em]"
            >
              Distintas formas de compartir lo que somos.
            </h2>
          </div>
          <p className="max-w-[300px] text-sm leading-7 text-[#466581]">
            Cada camino expresa una parte de la historia de W’ke.
          </p>
        </div>
        <div className="mt-8 grid gap-7 md:grid-cols-3 md:gap-8 lg:mt-10 lg:gap-12">
          {creations.map(({ Icon, title, description, href, link }, index) => (
            <article key={title} className="border-t border-[#BFCBD6] pt-6">
              <div className="flex items-center justify-between">
                <Icon
                  aria-hidden="true"
                  className="size-8 stroke-[1.2] text-[#52789E]"
                />
                <span
                  aria-hidden="true"
                  className="font-serif text-sm italic text-[#466581]"
                >
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-2xl tracking-[-0.025em]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#466581]">
                {description}
              </p>
              <Link
                href={href}
                className="mt-5 inline-flex min-h-11 items-center gap-3 border-b border-[#A7B7C6] text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:border-[#D92F36] hover:text-[#D92F36]"
              >
                {link}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="pillars-heading"
        className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
              Lo que nos une
            </p>
            <h2
              id="pillars-heading"
              className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-tight tracking-[-0.04em]"
            >
              Nuestras raíces están vivas.
            </h2>
          </div>
          <p className="max-w-[280px] text-sm leading-7 text-[#466581]">
            Tres vínculos presentes en nuestra forma de crear y compartir.
          </p>
        </div>
        <div className="mt-8 grid gap-7 md:grid-cols-3 md:gap-8 lg:mt-10 lg:gap-12">
          {pillars.map(({ number, Icon, title: pillarTitle, description }) => (
            <article key={number} className="border-t border-[#BFCBD6] pt-6">
              <div className="flex items-center justify-between">
                <Icon
                  aria-hidden="true"
                  className="size-8 stroke-[1.2] text-[#52789E]"
                />
                <span
                  aria-hidden="true"
                  className="font-serif text-sm italic text-[#466581]"
                >
                  {number}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-3xl tracking-[-0.025em]">
                {pillarTitle}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#466581]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="craft-heading"
        className="mx-auto grid max-w-[1600px] items-stretch lg:grid-cols-2"
      >
        <div className="relative aspect-[3/2] bg-[#E9E4D9] lg:aspect-auto lg:min-h-[440px]">
          <Image
            src={craftsImage}
            alt="Detalle de un canasto artesanal con tejido en tonos naturales, rojos y negros"
            fill
            sizes="(min-width: 1600px) 800px, (min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-[#EDE8DD] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 2xl:px-20">
          <Hand
            aria-hidden="true"
            className="size-8 stroke-[1.2] text-[#52789E]"
          />
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
            Manos que crean
          </p>
          <h2
            id="craft-heading"
            className="mt-4 max-w-[520px] font-serif text-[clamp(2.25rem,3.7vw,3.75rem)] leading-[1.08] tracking-[-0.04em]"
          >
            El cuidado también se expresa en los detalles.
          </h2>
          <p className="mt-5 max-w-[470px] text-sm leading-7 text-[#466581] sm:text-base">
            Las formas y los tejidos son otra manera de compartir lo que somos.
            En las artesanías se encuentran la creatividad, el trabajo de la
            familia y la conexión con el territorio.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="family-voice-heading"
        className="border-y border-[#D4DCDF] bg-[#F1EDE4]"
      >
        <div className="mx-auto max-w-[1100px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="grid gap-6 sm:grid-cols-[0.35fr_1.65fr] sm:gap-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
                Voces de la familia
              </p>
              <span
                aria-hidden="true"
                className="mt-5 block h-px w-10 bg-[#D92F36]"
              />
            </div>
            <div>
              <h2 id="family-voice-heading" className="sr-only">
                Una voz compartida
              </h2>
              <blockquote className="m-0">
                <p className="font-serif text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.2] tracking-[-0.03em] text-[#102B50]">
                  “Queremos que cada creación acerque a las personas a la
                  naturaleza, al cuidado y a las historias que nos unen como
                  familia.”
                </p>
                <footer className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#466581]">
                  Familia W’ke
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="story-shop-heading"
        className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20"
      >
        <div className="flex flex-col gap-7 border-y border-[#D4DCDF] py-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-[650px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#466581] sm:text-xs">
              Nuestra historia continúa en lo que hacemos
            </p>
            <h2
              id="story-shop-heading"
              className="mt-4 font-serif text-[clamp(2rem,3vw,3rem)] leading-tight tracking-[-0.035em]"
            >
              Conoce las creaciones de W’ke.
            </h2>
          </div>
          <Link
            href="/tienda"
            className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-between gap-8 bg-[#D92F36] px-6 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#BD252C] sm:w-fit"
          >
            Explorar la tienda{" "}
            <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
}
