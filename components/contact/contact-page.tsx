"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import plantsImage from "../../assets/images/contacto-plantas-territorio.webp";

const CONTACT_EMAIL = "contacto@wke.com";

export default function ContactPage({
  title,
  summary,
}: {
  title?: string;
  summary?: string;
}) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const topic = String(form.get("topic") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(topic || "Mensaje desde wke.com");
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\nMotivo: ${topic}\n\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main className="overflow-hidden bg-[#FAF8F4] text-[#102B50] [color-scheme:light]">
      <section className="bg-[#F1EDE4] px-5 pb-14 pt-12 sm:px-9 sm:pb-20 sm:pt-16 lg:px-14 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#466581] sm:text-xs">
              <span className="h-px w-8 bg-[#D92F36]" /> W’ke · Putumayo,
              Colombia
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-[clamp(3rem,7vw,6.25rem)] leading-[0.96] tracking-[-0.045em] text-[#102B50]">
              {title || "Hablemos."}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#466581] sm:text-base sm:leading-8">
              {summary ||
                "Cada conversación abre un camino. Cuéntanos qué tienes en mente: queremos escucharte y compartir contigo lo que hacemos desde nuestro territorio."}
            </p>
            <a
              href="#escribenos"
              className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-[#D92F36] pb-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#102B50] hover:text-[#D92F36]"
            >
              Escríbenos{" "}
              <ArrowDown aria-hidden="true" className="size-4 text-[#D92F36]" />
            </a>
          </div>
          <figure className="relative order-1 aspect-[4/3] lg:order-2 lg:aspect-[1.12/1]">
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 z-10 hidden h-24 w-24 border-b border-l border-[#D92F36] sm:block"
            />
            <Image
              src={plantsImage}
              alt="Planta del territorio con una flor roja"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute bottom-0 right-0 bg-[#FAF8F4] px-4 py-3 text-[10px] uppercase tracking-[0.12em] text-[#466581]">
              Plantas y saberes del territorio
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="escribenos"
        className="scroll-mt-24 border-y border-[#D4DCDF] bg-[#F1EDE4] px-5 py-14 sm:px-9 sm:py-20 lg:px-14 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#466581] sm:text-xs">
              Un mensaje nos acerca
            </p>
            <h2 className="mt-4 max-w-lg font-serif text-4xl leading-[1.04] tracking-tight sm:text-5xl">
              ¿En qué podemos ayudarte?
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#466581] sm:text-base sm:leading-8">
              Pregúntanos por nuestros productos, el trabajo artístico,
              colaboraciones o cualquier tema relacionado con W’ke.
            </p>

            <ul className="mt-9 border-t border-[#BFCBD6]">
              <li className="border-b border-[#BFCBD6] py-5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-center gap-4"
                >
                  <Mail
                    aria-hidden="true"
                    className="size-5 shrink-0 stroke-[1.4] text-[#52789E]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#607C9D]">
                      Correo electrónico
                    </span>
                    <span className="mt-1 block break-all text-sm text-[#102B50]">
                      {CONTACT_EMAIL}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-[#D92F36] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
              <li className="flex items-center gap-4 border-b border-[#BFCBD6] py-5">
                <MapPin
                  aria-hidden="true"
                  className="size-5 shrink-0 stroke-[1.4] text-[#52789E]"
                />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#607C9D]">
                    Desde el territorio
                  </span>
                  <span className="mt-1 block text-sm text-[#102B50]">
                    Putumayo, Colombia
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-4 py-5">
                <MessageCircle
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 stroke-[1.4] text-[#52789E]"
                />
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#607C9D]">
                    Visitas y encuentros
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#466581]">
                    Escríbenos antes para coordinarlos.
                  </span>
                </span>
              </li>
            </ul>
            <Link
              href="/nuestra_historia"
              className="mt-3 inline-flex items-center gap-2 border-b border-[#9DAEBA] pb-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#466581] hover:border-[#D92F36] hover:text-[#102B50]"
            >
              Conoce nuestra historia{" "}
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-[#D92F36]"
              />
            </Link>
          </div>

          <div className="min-w-0">
            <div className="border-t border-[#BFCBD6] pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#466581]">
                Formulario de contacto
              </p>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl">
                Déjanos tu mensaje
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="mt-7">
              <div className="grid gap-x-7 sm:grid-cols-2">
                <label className="block border-b border-[#AEBBC4] py-3">
                  <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#466581]">
                    Nombre
                  </span>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Tu nombre"
                    className="min-h-8 w-full bg-transparent text-sm text-[#102B50] outline-none placeholder:text-[#8393A0] focus-visible:ring-2 focus-visible:ring-[#D92F36]"
                  />
                </label>
                <label className="block border-b border-[#AEBBC4] py-3">
                  <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#466581]">
                    Correo electrónico
                  </span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="tu@correo.com"
                    className="min-h-8 w-full bg-transparent text-sm text-[#102B50] outline-none placeholder:text-[#8393A0] focus-visible:ring-2 focus-visible:ring-[#D92F36]"
                  />
                </label>
              </div>
              <label className="mt-5 block border-b border-[#AEBBC4] py-3">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#466581]">
                  Tema
                </span>
                <select
                  name="topic"
                  required
                  defaultValue=""
                  className="min-h-8 w-full cursor-pointer bg-transparent text-sm text-[#466581] outline-none focus-visible:ring-2 focus-visible:ring-[#D92F36]"
                >
                  <option value="" disabled>
                    Elige el motivo de tu mensaje
                  </option>
                  <option>Productos</option>
                  <option>Arte y creación</option>
                  <option>Colaboraciones</option>
                  <option>Otro</option>
                </select>
              </label>
              <label className="mt-5 block border-b border-[#AEBBC4] py-3">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#466581]">
                  Mensaje
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                  className="w-full resize-y bg-transparent text-sm leading-relaxed text-[#102B50] outline-none placeholder:text-[#8393A0] focus-visible:ring-2 focus-visible:ring-[#D92F36]"
                />
              </label>
              <button
                type="submit"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-between gap-3 bg-[#D92F36] px-5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#B9252B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B50] sm:w-auto sm:min-w-56"
              >
                {sent ? "Abriendo tu correo" : "Preparar mensaje"}
                {sent ? (
                  <Check aria-hidden="true" className="size-4" />
                ) : (
                  <Send aria-hidden="true" className="size-4" />
                )}
              </button>
              <p className="mt-3 text-xs leading-relaxed text-[#607C9D]">
                Se abrirá tu aplicación de correo con el mensaje listo para
                revisar y enviar.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
