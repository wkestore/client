import Image from "next/image";
import Link from "next/link";

import FooterMenu from "components/layout/footer-menu";
import { getMenu } from "lib/shopify";
import { Suspense } from "react";
import { ArrowUpRight, Mail } from "lucide-react";

export default async function Footer({
  visualStyle = "standard",
}: {
  visualStyle?: "standard" | "editorial";
}) {
  const currentYear = new Date().getFullYear();
  const skeleton = "h-5 w-full animate-pulse rounded-sm bg-[#E9E4D9]";
  const menu = await getMenu("next-js-frontend-footer-menu");

  return (
    <footer
      data-visual-style={visualStyle}
      className="border-t-2 border-[#D92F36] bg-[#FAF8F4] text-[#466581]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1.25fr_0.8fr_0.8fr_1fr] md:gap-10 md:py-14 lg:px-14">
        <div className="max-w-xs">
          <Link
            aria-label="Inicio"
            className="inline-flex items-center gap-3 text-[#102B50]"
            href="/"
          >
            <Image
              src="/logo3.png"
              alt="Logo W’ke"
              width={52}
              height={52}
              className="h-[52px] w-[52px] object-contain"
            />
            <span className="font-serif text-2xl font-semibold tracking-[-0.03em]">
              W’ke
            </span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-[#466581]">
            Productos, arte y saberes conectados con el territorio.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#102B50]">
            Navegación
          </p>
          <Suspense
            fallback={
              <div className="flex max-w-[200px] flex-col gap-3">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className={skeleton} />
                ))}
              </div>
            }
          >
            {menu.length ? (
              <FooterMenu menu={menu} visualStyle="editorial" />
            ) : (
              <Link
                className="home-footer-link inline-block py-1.5"
                href="/tienda"
              >
                Tienda
              </Link>
            )}
          </Suspense>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#102B50]">
            W’ke
          </p>
          <ul className="flex flex-col gap-0.5 text-sm">
            <li>
              <Link
                className="inline-block py-1.5 hover:text-[#D92F36]"
                href="/nuestra_historia"
              >
                Nuestra historia
              </Link>
            </li>
            <li>
              <Link
                className="inline-block py-1.5 hover:text-[#D92F36]"
                href="/arte"
              >
                Arte y creación
              </Link>
            </li>
            <li>
              <Link
                className="inline-block py-1.5 hover:text-[#D92F36]"
                href="/contacto"
              >
                Contacto
              </Link>
            </li>
          </ul>
        </div>
        <div className="border-t border-[#D4DCDF] pt-5 md:border-t-0 md:pt-0">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#102B50]">
            Atención al cliente
          </p>
          <p className="mb-3 text-sm leading-6">¿Tienes una pregunta? Escríbenos y te ayudamos.</p>
          <a
            href="mailto:contacto@wke.com"
            className="inline-flex items-center gap-2 text-sm text-[#102B50] underline decoration-[#C6B7A5] underline-offset-4 transition-colors hover:text-[#D92F36]"
          >
            <Mail aria-hidden="true" size={16} strokeWidth={1.5} /> contacto@wke.com
          </a>
          <Link
            href="/contacto"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#D92F36] hover:text-[#102B50]"
          >
            Más información <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
      <div className="border-t border-[#D4DCDF] bg-[#F1EDE4] py-5 text-xs">
        <div
          className="mx-auto flex w-full max-w-[1440px] flex-col gap-1 px-6 sm:px-10 md:flex-row md:items-center md:justify-between md:gap-4 lg:px-14"
        >
          <p>&copy; {currentYear} W’ke. Todos los derechos reservados.</p>
          <p>Hecho con cuidado en Colombia.</p>
        </div>
      </div>
    </footer>
  );
}
