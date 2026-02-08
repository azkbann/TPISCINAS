"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Piscina infinity com vista para jardim tropical",
    title: "Piscina Infinity",
    category: "Manutencao Premium",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Piscina iluminada a noite com LED",
    title: "Iluminacao Noturna",
    category: "Instalacao de LED",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Piscina retangular vista aerea",
    title: "Vista Aerea",
    category: "Limpeza Completa",
  },
  {
    src: "/images/after-1.jpg",
    alt: "Piscina residencial apos manutencao",
    title: "Residencial Premium",
    category: "Recuperacao Total",
  },
  {
    src: "/images/after-2.jpg",
    alt: "Piscina com mosaico renovado",
    title: "Revestimento Novo",
    category: "Reforma Completa",
  },
  {
    src: "/images/after-3.jpg",
    alt: "Piscina limpa com deck de pedra",
    title: "Tratamento Quimico",
    category: "Manutencao Mensal",
  },
];

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const goNext = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % galleryImages.length : null
    );
  const goPrev = () =>
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + galleryImages.length) % galleryImages.length
        : null
    );

  return (
    <section id="galeria" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Galeria
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Nossos trabalhos falam por si
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Confira uma selecao dos nossos melhores projetos de manutencao e
            recuperacao de piscinas.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              onClick={() => openLightbox(index)}
              aria-label={`Ver ${image.title} em tela cheia`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[hsl(205,85%,10%)]/0 transition-all duration-300 group-hover:bg-[hsl(205,85%,10%)]/60" />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-medium text-[hsl(195,85%,75%)]">
                  {image.category}
                </span>
                <span className="mt-1 font-heading text-xl font-bold text-white">
                  {image.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Visualizador de imagem"
        >
          <button
            type="button"
            className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            onClick={closeLightbox}
            aria-label="Fechar"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            className="absolute left-4 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            className="absolute right-4 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Proxima imagem"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightboxIndex].src || "/placeholder.svg"}
              alt={galleryImages[lightboxIndex].alt}
              fill
              className="rounded-lg object-contain"
            />
            <div className="absolute bottom-0 left-0 right-0 rounded-b-lg bg-black/50 p-4 text-center backdrop-blur-sm">
              <p className="text-sm text-[hsl(195,85%,75%)]">
                {galleryImages[lightboxIndex].category}
              </p>
              <p className="font-heading text-lg font-semibold text-white">
                {galleryImages[lightboxIndex].title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
