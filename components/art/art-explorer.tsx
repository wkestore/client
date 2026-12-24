"use client";

import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import plantsImage from "../../assets/images/arte-mirada-naturaleza.webp";
import craftsImage from "../../assets/images/arte-mirada-trama.webp";
import botanicalImage from "../../assets/images/arte-mirada-linea.webp";
import styles from "./art-page.module.css";

const studies = [
  {
    id: "naturaleza",
    number: "01",
    title: "Naturaleza",
    subtitle: "El color que ya existe.",
    text: "Verdes que se encuentran, una flor que rompe el paisaje y la luz que dibuja cada hoja. Antes de crear, detenerse a mirar.",
    image: plantsImage,
    alt: "Hojas verdes iluminadas por el sol junto a una flor roja",
    caption: "Fotografía de referencia botánica",
    position: "object-[65%_center]",
    background: "bg-[#E9E4DA]",
    fit: "object-cover",
    colors: ["#34482E", "#73804C", "#B63727"],
  },
  {
    id: "tejido",
    number: "02",
    title: "Trama",
    subtitle: "Una línea encuentra a otra.",
    text: "Repetición, ritmo y contraste. El detalle de un tejido invita a seguir los cruces y descubrir cómo una forma se construye con muchas otras.",
    image: craftsImage,
    alt: "Detalle de un canasto tejido con tramas naturales, rojas y negras",
    caption: "Fotografía de referencia de tejido",
    position: "object-center",
    background: "bg-[#E9E4DA]",
    fit: "object-cover",
    colors: ["#A47643", "#3D3026", "#9C382A"],
  },
  {
    id: "botanica",
    number: "03",
    title: "Línea",
    subtitle: "La naturaleza, en otro lenguaje.",
    text: "Un contorno, una curva, una nervadura. Las formas botánicas también pueden mirarse desde el dibujo y el contraste del azul sobre el papel.",
    image: botanicalImage,
    alt: "Ilustración decorativa azul de hojas, frutos y flores",
    caption: "Recurso gráfico botánico de W’ke",
    position: "object-center",
    background: "bg-[#ECE8DD]",
    fit: "object-contain p-7 sm:p-10",
    colors: ["#102B50", "#52789E", "#D8E5F0"],
  },
];

export default function ArtExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const active = studies[activeIndex]!;

  useEffect(() => {
    if (!open) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollTo({
      left: zoomed ? (viewport.scrollWidth - viewport.clientWidth) / 2 : 0,
      top: zoomed ? (viewport.scrollHeight - viewport.clientHeight) / 2 : 0,
      behavior: "auto",
    });
    if (zoomed) viewport.focus({ preventScroll: true });
  }, [open, zoomed, activeIndex]);

  function selectStudy(index: number) {
    setActiveIndex(index);
    setZoomed(false);
  }

  function closeViewer() {
    setOpen(false);
    setZoomed(false);
  }

  function move(direction: -1 | 1) {
    setZoomed(false);
    setActiveIndex(
      (index) => (index + direction + studies.length) % studies.length,
    );
  }

  return (
    <>
      <div
        role="group"
        aria-label="Elige una mirada"
        className="mt-7 grid grid-cols-3 gap-2 lg:hidden"
      >
        {studies.map((study, index) => (
          <button
            key={study.id}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => selectStudy(index)}
            className={`flex min-h-12 items-center justify-center gap-2 border px-2 text-[11px] font-medium transition-colors ${activeIndex === index ? "border-[#D92F36] bg-[#EDE7DA] text-[#102B50]" : "border-[#C8D1D9] bg-[#FAF8F4]/70 text-[#466581] hover:bg-[#FAF8F4]"}`}
          >
            <span aria-hidden="true" className="font-serif text-[10px] italic">
              {study.number}
            </span>
            {study.title}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-6 lg:mt-10 lg:grid-cols-[1.5fr_0.75fr] lg:gap-12">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Ampliar: ${active.title}`}
            className={`group relative block aspect-[4/3] w-full overflow-hidden text-left sm:aspect-[3/2] ${active.background}`}
          >
            <Image
              key={active.id}
              src={active.image}
              alt={active.alt}
              fill
              sizes="(min-width: 1440px) 840px, (min-width: 1024px) 65vw, 100vw"
              className={`${active.fit} ${active.position} ${styles.reveal} transition-transform duration-700 motion-safe:group-hover:scale-[1.025]`}
            />
            <span className="absolute bottom-4 right-4 grid size-11 place-items-center bg-[#FAF8F4] text-[#102B50] transition-colors group-hover:bg-[#D92F36] group-hover:text-white sm:bottom-6 sm:right-6">
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </span>
          </button>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#C8D1D9] pb-4 text-[10px] uppercase tracking-[0.13em] text-[#466581]">
            <p aria-live="polite" aria-atomic="true">
              {active.number} / {active.caption}
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex min-h-9 items-center gap-2 font-semibold text-[#102B50]"
            >
              Ampliar imagen{" "}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </button>
          </div>
        </div>
        <div className="min-w-0 lg:pt-3">
          <fieldset className="hidden lg:block">
            <legend className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#466581]">
              Elige una mirada
            </legend>
            <div className="space-y-0">
              {studies.map((study, index) => (
                <label
                  key={study.id}
                  className={`flex min-h-[88px] cursor-pointer items-center gap-3 border-b px-3 py-3 transition-colors focus-within:ring-2 focus-within:ring-inset focus-within:ring-[#102B50] sm:gap-4 sm:px-4 ${activeIndex === index ? "border-[#D92F36] bg-[#EDE7DA] text-[#102B50]" : "border-[#C8D1D9] text-[#102B50] hover:bg-[#FAF8F4]/70"}`}
                >
                  <input
                    type="radio"
                    name="art-study"
                    value={study.id}
                    checked={activeIndex === index}
                    onChange={() => selectStudy(index)}
                    className="sr-only"
                  />
                  <span className="relative size-14 shrink-0 overflow-hidden bg-[#E9E4DA] sm:size-16">
                    <Image
                      src={study.image}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] uppercase tracking-[0.12em] text-[#466581]">
                      {study.number} / Referencia
                    </span>
                    <span className="mt-1 block font-serif text-xl tracking-[-0.02em] sm:text-2xl">
                      {study.title}
                    </span>
                  </span>
                  {activeIndex === index ? (
                    <Check aria-hidden="true" className="size-4 text-[#D92F36]" />
                  ) : (
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  )}
                </label>
              ))}
            </div>
          </fieldset>
          <div
            key={active.id}
            aria-live="polite"
            className={`pt-6 ${styles.reveal} lg:pt-7`}
          >
            <h3 className="font-serif text-2xl italic leading-tight tracking-[-0.02em]">
              {active.subtitle}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#466581]">
              {active.text}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#466581]">
                Colores de referencia
              </span>
              <div aria-hidden="true" className="flex gap-1.5">
                {active.colors.map((color) => (
                  <span
                    key={color}
                    className="size-4 border border-black/10"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={open} onClose={closeViewer} className="relative z-50">
        <div className="fixed inset-0 bg-[#07172A]/95" aria-hidden="true" />
        <div className="fixed inset-0 overflow-y-auto p-3 sm:p-6">
          <div className="flex min-h-full items-center justify-center">
            <DialogPanel
              className="w-full max-w-[1400px] text-[#FAF8F4] [color-scheme:dark]"
              onKeyDown={(event) => {
                if (zoomed || event.ctrlKey || event.metaKey || event.altKey)
                  return;
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  move(-1);
                }
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  move(1);
                }
              }}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <DialogTitle className="font-serif text-2xl">
                    {active.title}
                  </DialogTitle>
                  <Description className="mt-1 text-xs text-[#CAD7E3]">
                    {active.caption}
                  </Description>
                </div>
                <button
                  type="button"
                  onClick={closeViewer}
                  aria-label="Cerrar imagen"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
              <div
                ref={viewportRef}
                tabIndex={zoomed ? 0 : undefined}
                role="region"
                aria-label={
                  zoomed
                    ? "Detalle ampliado: desplázate para recorrer la imagen"
                    : "Imagen completa"
                }
                className={`h-[60svh] min-h-[200px] max-h-[850px] overflow-auto ${active.background}`}
              >
                <div
                  className={`relative ${zoomed ? "h-[200%] w-[200%]" : "h-full w-full"}`}
                >
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    sizes="(min-width: 1440px) 1400px, 100vw"
                    className="object-contain p-3 sm:p-6"
                  />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  aria-pressed={zoomed}
                  onClick={() => setZoomed(!zoomed)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-xs hover:bg-white/10"
                >
                  {zoomed ? (
                    <ZoomOut aria-hidden="true" className="size-4" />
                  ) : (
                    <ZoomIn aria-hidden="true" className="size-4" />
                  )}
                  {zoomed ? "Ver imagen completa" : "Acercar al detalle"}
                </button>
                <p className="text-[10px] leading-5 text-[#CAD7E3]">
                  {zoomed
                    ? "Desplázate para recorrer el detalle · Esc para cerrar"
                    : "← → para cambiar · Esc para cerrar"}
                </p>
              </div>
              <div
                role="group"
                aria-label="Referencias del visor"
                className="mt-4 flex justify-center gap-3"
              >
                {studies.map((study, index) => (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => selectStudy(index)}
                    aria-label={`Ver referencia: ${study.title}`}
                    aria-pressed={activeIndex === index}
                    className={`relative h-14 w-20 overflow-hidden border-2 ${activeIndex === index ? "border-[#FAF8F4]" : "border-transparent opacity-60 hover:opacity-100"} ${study.background}`}
                  >
                    <Image
                      src={study.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Ver referencia anterior"
                  className="grid size-11 place-items-center rounded-full border border-white/30 hover:bg-white/10"
                >
                  <ArrowLeft aria-hidden="true" className="size-5" />
                </button>
                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="text-xs tracking-[0.15em]"
                >
                  {active.number} / 03
                </p>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Ver referencia siguiente"
                  className="grid size-11 place-items-center rounded-full border border-white/30 hover:bg-white/10"
                >
                  <ArrowRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
}

