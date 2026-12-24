import type { Metadata } from "next";
import { ArrowRight, CircleHelp, Heart } from "lucide-react";
import Link from "next/link";
import Footer from "components/layout/footer";
import { AccountDashboard } from "components/account/account-dashboard";

export const metadata: Metadata = {
  title: "Mi cuenta",
  description: "Consulta tus compras y encuentra ayuda para tu cuenta W’ke.",
  alternates: { canonical: "/cuenta" },
};

export default function CuentaPage() {
  return (
    <>
      <main className="bg-[#FAF8F4] text-[#102B50] [color-scheme:light]">
        <section className="border-b border-[#D4DCDF]">
          <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-9 sm:px-9 sm:pb-16 sm:pt-12 lg:px-12 lg:pb-20">
            <nav
              aria-label="Ruta de navegación"
              className="flex items-center gap-2 text-xs text-[#527392]"
            >
              <Link href="/" className="hover:text-[#D92F36] hover:underline">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Mi cuenta</span>
            </nav>
            <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527392] sm:text-xs">
                  <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
                  Tu espacio W’ke
                </p>
                <h1 className="mt-4 font-serif text-[clamp(3rem,8vw,6rem)] leading-[0.92] tracking-[-0.05em]">
                  Mi cuenta
                </h1>
                <p className="mt-5 max-w-xl text-sm leading-7 text-[#466581] sm:text-base sm:leading-8">
                  Un lugar sencillo para seguir tus compras y encontrar ayuda
                  cuando la necesites.
                </p>
              </div>
              <Link
                href="/tienda"
                className="inline-flex min-h-11 w-fit items-center gap-3 border-b border-[#D92F36] text-xs font-semibold uppercase tracking-[0.08em] transition-colors hover:text-[#D92F36]"
              >
                Volver a la tienda
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-9 sm:py-16 lg:px-12 lg:py-20">
          <AccountDashboard />

          <aside className="mt-10 grid gap-5 border-t border-[#D4DCDF] bg-[#F1EDE4] px-5 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-6 sm:px-7 sm:py-7">
            <span className="grid size-11 place-items-center border border-[#C9D3DD] text-[#466581]">
              <CircleHelp aria-hidden="true" className="size-5 stroke-[1.4]" />
            </span>
            <div>
              <h2 className="font-serif text-xl">¿Necesitas una mano?</h2>
              <p className="mt-1 text-sm leading-6 text-[#466581]">
                Escríbenos y te ayudamos con tu pedido o con nuestros productos.
              </p>
            </div>
            <Link
              href="/contacto"
              className="inline-flex min-h-11 w-fit items-center gap-3 border-b border-[#D92F36] text-xs font-semibold uppercase tracking-[0.08em] hover:text-[#D92F36]"
            >
              Contactar soporte{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </aside>

          <div className="mt-8 flex items-center gap-3 text-xs text-[#527392]">
            <Heart
              aria-hidden="true"
              className="size-4 stroke-[1.4] text-[#D92F36]"
            />
            Gracias por apoyar el trabajo de nuestra familia.
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
