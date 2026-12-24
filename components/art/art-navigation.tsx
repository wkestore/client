"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const sections = [
  { id: "artista", number: "01", title: "La mirada" },
  { id: "galeria", number: "02", title: "Obras" },
  { id: "miradas", number: "03", title: "Cuaderno" },
];

export default function ArtNavigation() {
  const [activeSection, setActiveSection] = useState("");
  const [progress, setProgress] = useState(0);
  const [navbarOffset, setNavbarOffset] = useState(76);

  useEffect(() => {
    const navbar = document.querySelector<HTMLElement>("[data-site-navbar]");
    if (!navbar) return;

    const syncNavbarOffset = () => {
      setNavbarOffset(
        navbar.dataset.visible === "true" ? navbar.offsetHeight : 0,
      );
    };

    syncNavbarOffset();
    const observer = new MutationObserver(syncNavbarOffset);
    observer.observe(navbar, {
      attributes: true,
      attributeFilter: ["data-visible"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const page = document.getElementById("arte-inicio");
      if (!page) return;
      const bounds = page.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - window.innerHeight);
      setProgress(
        Math.round(Math.max(0, Math.min(1, -bounds.top / travel)) * 100),
      );
      let current = "";
      for (const section of sections) {
        if (
          (document.getElementById(section.id)?.getBoundingClientRect().top ??
            Infinity) <= 180
        )
          current = section.id;
      }
      setActiveSection(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label="Recorrido de arte"
      style={{ top: navbarOffset }}
      className="sticky z-10 border-b border-[#C8D1D9] bg-[#FAF8F4]/95 shadow-[0_4px_12px_-10px_#102b5050] backdrop-blur-sm transition-[top] duration-500 ease motion-reduce:transition-none"
    >
      <div className="mx-auto flex max-w-[1440px] items-stretch justify-between gap-2 px-3 sm:px-10 lg:px-14">
        <div className="grid flex-1 grid-cols-3 sm:flex sm:gap-6 lg:gap-10">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={
                activeSection === section.id ? "location" : undefined
              }
              className={`inline-flex min-h-14 items-center justify-center gap-1.5 border-b-2 px-1 text-[10px] font-semibold transition-colors sm:gap-3 sm:px-0 sm:text-xs ${activeSection === section.id ? "border-[#D92F36] text-[#102B50]" : "border-transparent text-[#466581] hover:text-[#102B50]"}`}
            >
              <span
                aria-hidden="true"
                className="font-serif text-[10px] font-normal italic opacity-75"
              >
                {section.number}
              </span>
              {section.title}
            </a>
          ))}
        </div>
        <a
          href="#arte-inicio"
          aria-label="Volver al inicio de arte"
          className="inline-flex min-h-14 items-center justify-center gap-2 px-2 text-xs text-[#466581] hover:text-[#102B50]"
        >
          <span className="hidden sm:inline">Volver arriba</span>
          <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </div>
      <div
        role="progressbar"
        aria-label="Recorrido de la página de arte"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="absolute inset-x-0 bottom-0 h-0.5 bg-transparent"
      >
        <div
          className="h-full bg-[#D92F36]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </nav>
  );
}
