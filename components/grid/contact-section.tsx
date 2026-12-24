"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Input,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Textarea,
} from "@headlessui/react";
import Image, { type ImageProps } from "next/image";
import {
  MessageField,
  SelectField,
  TextField,
} from "components/forms/form-fields";
import {
  Check,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  UserRound,
  Waves,
} from "lucide-react";

const CONTACT_EMAIL = "contacto@wke.com";

type ContactSectionProps = {
  landscapeImage: ImageProps["src"];
  detailImage: ImageProps["src"];
  visualStyle?: "standard" | "editorial";
};

export function ContactSection({
  landscapeImage,
  detailImage,
  visualStyle = "standard",
}: ContactSectionProps) {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState("");
  const [topicInvalid, setTopicInvalid] = useState(false);
  const topicButtonRef = useRef<HTMLButtonElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!topic) {
      setTopicInvalid(true);
      topicButtonRef.current?.focus();
      return;
    }

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(topic || "Mensaje desde wke.com");
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\nMotivo: ${topic}\n\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (visualStyle === "editorial") {
    return (
      <section
        aria-labelledby="home-contact-heading"
        className="border-y border-[#D4DCDF] bg-[#F1EDE4] px-6 py-10 text-[#102B50] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
      >
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="min-w-0">
            <p className="home-eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#D92F36]" />
              Contacto
            </p>
            <h2
              id="home-contact-heading"
              className="home-section-title mt-5 max-w-[520px]"
            >
              Estamos para escucharte.
            </h2>
            <p className="home-body mt-5 max-w-[480px]">
              Si tienes preguntas sobre nuestros productos, el trabajo
              artístico, colaboraciones o simplemente quieres conocer más sobre
              W’ke, puedes escribirnos. Te responderemos tan pronto sea posible.
            </p>

          </div>

          <div className="min-w-0 lg:pt-1">
            <div className="border-t border-[#BFCBD6] pt-5">
              <p className="home-eyebrow">
                Escríbenos
              </p>
              <h3 className="home-form-title mt-3">
                Cuéntanos cómo podemos ayudarte.
              </h3>
            </div>

            <form
              onSubmit={handleSubmit}
              autoComplete="off"
              className="home-contact-form mt-6"
            >
              <div className="grid gap-x-7 sm:grid-cols-2">
                <TextField
                  label="Nombre completo"
                  name="name"
                  autoComplete="off"
                  required
                  placeholder="Tu nombre"
                />
                <TextField
                  label="Correo electrónico"
                  name="email"
                  type="email"
                  autoComplete="off"
                  required
                  placeholder="tu@correo.com"
                />
              </div>
              <SelectField
                label="Motivo de tu mensaje"
                name="topic"
                value={topic}
                options={["Productos", "Arte y creación", "Colaboraciones", "Otro"]}
                onChange={(value) => {
                  setTopic(value);
                  setTopicInvalid(false);
                }}
                invalid={topicInvalid}
                errorId="home-topic-error"
                errorMessage="Selecciona un motivo para tu mensaje."
                buttonRef={topicButtonRef}
              />
              <MessageField
                label="Escribe tu mensaje"
                name="message"
                required
                placeholder="¿Qué te gustaría contarnos?"
              />
              <button
                type="submit"
                className="home-action mt-6 inline-flex min-h-12 w-full items-center justify-between gap-4 bg-[#D92F36] px-5 text-white transition-colors hover:bg-[#BD252C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102B50] sm:w-auto sm:min-w-[240px]"
              >
                {sent ? "Abrir correo para enviar" : "Enviar mensaje"}
                <Send aria-hidden="true" className="size-4" />
              </button>
              <p className="mt-3 text-xs leading-relaxed text-[#466581]">
                El formulario prepara el mensaje en tu aplicación de correo.
              </p>
            </form>
          </div>
          <ul className="mt-1 grid gap-x-8 lg:col-span-2 lg:grid-cols-3">
            <li className="border-t border-[#BFCBD6] py-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-start gap-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36]"
              >
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 stroke-[1.4] text-[#52789E]"
                />
                <span className="min-w-0">
                  <span className="home-detail-title block">Correo</span>
                  <span className="mt-1 block break-all text-sm text-[#466581] group-hover:text-[#D92F36]">
                    {CONTACT_EMAIL}
                  </span>
                </span>
              </a>
            </li>
            <li className="border-t border-[#BFCBD6] py-4">
              <div className="flex items-start gap-4">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 stroke-[1.4] text-[#52789E]"
                />
                <span>
                  <span className="home-detail-title block">Ubicación</span>
                  <span className="home-body mt-1 block">
                    Putumayo, Colombia. Para visitas o encuentros, coordinemos
                    previamente por correo.
                  </span>
                </span>
              </div>
            </li>
            <li className="border-t border-[#BFCBD6] py-4">
              <div className="flex items-start gap-4">
                <MessageCircle
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 stroke-[1.4] text-[#52789E]"
                />
                <span>
                  <span className="home-detail-title block">WhatsApp</span>
                  <span className="home-body mt-1 block">
                    Estamos preparando este canal. Mientras tanto, puedes
                    escribirnos por correo.
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#FAF8F4] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4 lg:row-span-3">
          <p className="font-serif text-xs font-bold uppercase tracking-[0.22em] text-[#52789E] sm:text-sm">
            Contacto
          </p>
          <div className="mt-4 h-[3px] w-[82px] bg-[#F13D43]" />
          <h2 className="mt-5 font-serif text-[clamp(2.75rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-[#102B50]">
            Estamos para escucharte.
          </h2>
          <p className="mt-5 text-base leading-[1.5] text-[#607C9D] sm:text-lg">
            Si tienes preguntas sobre nuestros productos, el trabajo artístico,
            colaboraciones o simplemente quieres conocer más sobre W’ke, puedes
            escribirnos. Te responderemos tan pronto sea posible.
          </p>

          <form onSubmit={handleSubmit} className="home-contact-form mt-6 space-y-2.5">
            <label className="flex min-h-11 items-center gap-3 border border-[#AFC4DA] bg-[#FEFDFC] px-3 text-[#52789E] focus-within:ring-2 focus-within:ring-[#7DA4CE]">
              <UserRound aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span className="sr-only">Nombre completo</span>
              <Input
                name="name"
                autoComplete="name"
                required
                placeholder="Nombre completo"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#244A70] outline-none placeholder:text-[#607C9D]"
              />
            </label>
            <label className="flex min-h-11 items-center gap-3 border border-[#AFC4DA] bg-[#FEFDFC] px-3 text-[#52789E] focus-within:ring-2 focus-within:ring-[#7DA4CE]">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span className="sr-only">Correo electrónico</span>
              <Input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Correo electrónico"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#244A70] outline-none placeholder:text-[#607C9D]"
              />
            </label>
            <div
              className={`relative flex min-h-11 items-center gap-3 border bg-[#FEFDFC] px-3 text-[#52789E] focus-within:ring-2 focus-within:ring-[#7DA4CE] ${topicInvalid ? "border-[#D92F36]" : "border-[#AFC4DA]"}`}
            >
              <span aria-hidden="true" className="text-lg leading-none">◇</span>
              <Listbox
                value={topic}
                onChange={(value) => {
                  setTopic(value);
                  setTopicInvalid(false);
                }}
                name="topic"
                invalid={topicInvalid}
              >
                <ListboxButton
                  ref={topicButtonRef}
                  aria-label="Motivo de tu mensaje"
                  aria-invalid={topicInvalid}
                  aria-describedby={topicInvalid ? "home-topic-error" : undefined}
                  className="flex min-h-11 min-w-0 w-full cursor-pointer items-center justify-between gap-3 bg-transparent text-left text-sm focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
                >
                  <span className={topic ? "text-[#244A70]" : "text-[#607C9D]"}>
                    {topic || "Motivo de tu mensaje"}
                  </span>
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#52789E]" />
                </ListboxButton>
                <ListboxOptions
                  anchor="bottom"
                  className="z-50 mt-1 w-[var(--button-width)] rounded-sm border border-[#D4DCDF] bg-[#FAF8F4] p-1 shadow-lg focus:outline-none"
                >
                  {["Productos", "Arte y creación", "Colaboraciones", "Otro"].map(
                    (option) => (
                      <ListboxOption
                        key={option}
                        value={option}
                        className="flex cursor-pointer items-center justify-between px-3 py-2 text-sm text-[#102B50] data-focus:bg-[#F1EDE4] data-selected:text-[#D92F36]"
                      >
                        {({ selected }) => (
                          <>
                            {option}
                            {selected && <Check aria-hidden="true" className="size-4" />}
                          </>
                        )}
                      </ListboxOption>
                    ),
                  )}
                </ListboxOptions>
              </Listbox>
              {topicInvalid && (
                <span id="home-topic-error" className="sr-only">
                  Selecciona un motivo para tu mensaje.
                </span>
              )}
            </div>
            <label className="flex min-h-[100px] items-start gap-3 border border-[#AFC4DA] bg-[#FEFDFC] px-3 py-3 text-[#52789E] focus-within:ring-2 focus-within:ring-[#7DA4CE]">
              <MessageCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <span className="sr-only">Escribe tu mensaje</span>
              <Textarea
                name="message"
                required
                placeholder="Escribe tu mensaje"
                className="min-h-[76px] min-w-0 flex-1 resize-y bg-transparent text-sm text-[#244A70] outline-none placeholder:text-[#607C9D]"
              />
            </label>
            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center gap-4 bg-[#F13D43] px-6 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#D92F36] sm:text-sm"
            >
              {sent ? "Abrir correo para enviar" : "Enviar mensaje"}
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-2 text-xs leading-relaxed text-[#607C9D]">
            El formulario prepara el mensaje en tu aplicación de correo.
          </p>
        </div>

        <div className="relative min-h-[220px] overflow-hidden sm:min-h-[300px] lg:col-span-8 lg:min-h-[350px]">
          <Image
            src={landscapeImage}
            alt="Atardecer sobre el río y el territorio"
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-8">
          <article className="border border-[#D4DEE8] bg-[#FEFDFC] p-5">
            <MessageCircle aria-hidden="true" className="h-8 w-8 text-[#1680EB]" />
            <h3 className="mt-3 font-serif text-xs font-bold uppercase tracking-[0.15em] text-[#244A70]">
              WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#607C9D]">
              Estamos preparando este canal. Mientras tanto, puedes escribirnos
              por correo.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex min-h-10 items-center gap-2 border border-[#7DA4CE] px-3 text-[11px] font-semibold uppercase tracking-wide text-[#52789E] transition-colors hover:bg-[#EAF2F8]"
            >
              Escribir por correo <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="border border-[#D4DEE8] bg-[#FEFDFC] p-5">
            <Mail aria-hidden="true" className="h-8 w-8 text-[#1680EB]" />
            <h3 className="mt-3 font-serif text-xs font-bold uppercase tracking-[0.15em] text-[#244A70]">
              Correo
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#607C9D]">
              Puedes escribirnos por correo electrónico.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-block break-all text-sm font-medium text-[#1680EB] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </article>

          <article className="border border-[#D4DEE8] bg-[#FEFDFC] p-5">
            <MapPin aria-hidden="true" className="h-8 w-8 text-[#1680EB]" />
            <h3 className="mt-3 font-serif text-xs font-bold uppercase tracking-[0.15em] text-[#244A70]">
              Ubicación
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#607C9D]">
              Putumayo, Colombia
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#607C9D]">
              Para visitas o encuentros, coordinemos previamente por correo.
            </p>
          </article>
        </div>

        <div className="grid overflow-hidden border border-[#D4DEE8] bg-[#FEFDFC] sm:grid-cols-[1fr_1.35fr] lg:col-span-8">
          <div className="relative min-h-[150px] sm:min-h-[180px]">
            <Image
              src={detailImage}
              alt="Detalle de una hoja del territorio"
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center gap-5 p-5 sm:p-7">
            <Waves aria-hidden="true" className="h-9 w-9 shrink-0 text-[#1680EB]" />
            <div className="border-l border-[#9BB5D0] pl-5">
              <h3 className="font-serif text-xs font-bold uppercase tracking-[0.15em] text-[#244A70]">
                Conexión real
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#607C9D] sm:text-base">
                Valoramos cada mensaje. Este espacio es una forma de
                mantenernos cerca, compartir y seguir construyendo juntos este
                proyecto familiar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
