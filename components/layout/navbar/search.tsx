"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Form from "next/form";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

const mockResults = [
  { title: "Riego medicinal W’ke", type: "Producto" },
  { title: "Plantas aromáticas", type: "Colección" },
  { title: "Artesanías", type: "Colección" },
  { title: "Nuestra historia", type: "Página" },
];

export default function Search({
  variant = "compact",
}: {
  variant?: "compact" | "mobile";
}) {
  const searchParams = useSearchParams();
  const isMobile = variant === "mobile";
  const [isOpen, setIsOpen] = useState(isMobile);
  const [query, setQuery] = useState(searchParams?.get("q") || "");
  const containerRef = useRef<HTMLDivElement>(null);
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return [];
    return mockResults.filter((result) =>
      result.title.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  useEffect(() => {
    if (!isOpen || isMobile) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen, isMobile]);

  return (
    <div ref={containerRef} className="relative">
      <Form
        action="/search"
        role="search"
        className={`flex items-center gap-2 transition-[width,padding,border-color] duration-300 ease ${isMobile ? "h-11 w-full border-b border-[#AEBBC4]" : isOpen ? "h-10 w-44 border-b border-[#D92F36] px-1 sm:w-52" : "h-10 w-10 justify-center"}`}
      >
        {!isMobile && (
          <button
            type="button"
            aria-label={isOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="grid size-9 shrink-0 cursor-pointer place-items-center text-[#102B50] transition-colors duration-200 ease-out hover:text-[#D92F36]"
          >
            <MagnifyingGlassIcon className="h-5 w-5 stroke-[1.8]" />
          </button>
        )}
        {isOpen && (
          <input
            type="text"
            name="q"
            aria-label="Buscar productos y contenido"
            placeholder={
              isMobile ? "Buscar productos y contenido" : "¿Qué buscas?"
            }
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsOpen(false);
            }}
            className="nav-search-input min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-sm text-[#102B50] shadow-none outline-none ring-0 placeholder:text-[#607C9D] focus:border-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        )}
      </Form>

      {isOpen && query.trim() && (
        <div
          className={`absolute top-full z-50 mt-2 overflow-hidden border border-[#D4DCDF] bg-[#FAF8F4] py-2 ${isMobile ? "left-0 w-full" : "right-0 w-64"}`}
        >
          <p className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#607C9D]">
            Resultados
          </p>
          {results.length ? (
            results.map((result) => (
              <Link
                key={result.title}
                href={`/search?q=${encodeURIComponent(result.title)}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between gap-3 border-t border-[#E5E1D9] px-4 py-2.5 text-sm text-[#102B50] transition-colors hover:bg-[#F1EDE4]"
              >
                <span>{result.title}</span>
                <span className="shrink-0 text-[10px] uppercase tracking-wide text-[#607C9D]">
                  {result.type}
                </span>
              </Link>
            ))
          ) : (
            <p className="px-4 py-2 text-sm text-[#466581]">
              No encontramos coincidencias.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function SearchSkeleton() {
  return (
    <div className="flex h-10 w-10 items-center justify-center text-[#102B50]">
      <MagnifyingGlassIcon className="h-5 w-5 stroke-[1.8]" />
    </div>
  );
}
