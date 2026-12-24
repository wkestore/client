"use client";

import { ArrowLeft, ArrowRight, Leaf } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export function Gallery({
  images,
}: {
  images: { src: string; altText: string }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedIndex = Number.parseInt(searchParams.get("image") ?? "0", 10);
  const imageIndex =
    Number.isInteger(requestedIndex) && requestedIndex >= 0
      ? requestedIndex % Math.max(images.length, 1)
      : 0;
  const activeImage = images[imageIndex];

  const updateImage = (index: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("image", index.toString());
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const hasImages = images.length > 0;
  const hasMultipleImages = images.length > 1;
  const previousImageIndex =
    (imageIndex - 1 + Math.max(images.length, 1)) % Math.max(images.length, 1);
  const nextImageIndex = (imageIndex + 1) % Math.max(images.length, 1);

  return (
    <div
      className={`grid gap-3 ${hasImages ? "grid-cols-1 lg:grid-cols-[76px_minmax(0,1fr)] lg:gap-4" : "grid-cols-1"}`}
    >
      {hasImages ? (
        <ul
          aria-label="Imágenes del producto"
          className="order-2 -mx-1 flex max-w-full gap-2 overflow-x-auto py-1 [scrollbar-width:thin] lg:order-1 lg:mx-0 lg:max-h-[760px] lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto"
        >
          {images.map((image, index) => {
            const isActive = index === imageIndex;
            return (
              <li
                key={`${image.src}-${index}`}
                className="size-16 shrink-0 sm:size-[72px]"
              >
                <button
                  type="button"
                  onClick={() => updateImage(index)}
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-pressed={isActive}
                  className={`relative size-full overflow-hidden border-2 bg-[#F1EDE4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92F36] ${isActive ? "border-[#D92F36]" : "border-transparent hover:border-[#AEBCC6]"}`}
                >
                  <Image
                    src={image.src}
                    alt={image.altText}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      <div
        role="region"
        aria-label="Galería del producto"
        className={`relative order-1 aspect-square w-full max-w-[760px] overflow-hidden bg-[#F1EDE4] ${hasImages ? "lg:order-2" : ""}`}
      >
        {activeImage ? (
          <Image
            key={activeImage.src}
            className="object-contain"
            fill
            sizes="(min-width: 1024px) 48vw, 100vw"
            alt={activeImage.altText}
            src={activeImage.src}
            priority
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#466581]">
            <Leaf aria-hidden="true" className="size-10 stroke-[1.2]" />
            <span className="text-xs">Imagen por venir</span>
          </div>
        )}

        {hasImages ? (
          <>
            <span aria-live="polite" className="sr-only">
              Imagen {imageIndex + 1} de {images.length}
            </span>
            <div className="absolute bottom-4 right-4 flex border border-[#D4DCDF] bg-[#FAF8F4]/95 text-[#466581] backdrop-blur-sm">
              <button
                type="button"
                onClick={() => updateImage(previousImageIndex)}
                aria-label="Ver imagen anterior"
                disabled={!hasMultipleImages}
                className="grid size-11 place-items-center transition-colors hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D92F36] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <span className="flex items-center border-x border-[#D4DCDF] px-2 font-sans text-[10px] tabular-nums tracking-[0.08em]">
                {String(imageIndex + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => updateImage(nextImageIndex)}
                aria-label="Ver imagen siguiente"
                disabled={!hasMultipleImages}
                className="grid size-11 place-items-center transition-colors hover:text-[#D92F36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D92F36] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
