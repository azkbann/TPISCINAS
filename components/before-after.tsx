"use client";

import React from "react";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  image: string;
  imageAlt: string;
}

function BeforeAfterSlider({ image, imageAlt }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  return (
    <div
      ref={containerRef}
      className="group relative h-80 cursor-ew-resize select-none overflow-hidden rounded-2xl md:h-96"
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      role="slider"
      aria-label="Comparar antes e depois"
      aria-valuenow={Math.round(sliderPosition)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
    >
      {/* After image (full - clean pool) */}
      <Image
        src={image || "/placeholder.svg"}
        alt={`${imageAlt} - depois`}
        fill
        className="object-cover"
      />

      {/* Before image (same image with CSS filters to look dirty/neglected) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <div
          className="relative h-full"
          style={{ width: containerRef.current?.offsetWidth || "100%" }}
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={`${imageAlt} - antes`}
            fill
            className="object-cover"
            style={{
              filter:
                "saturate(0.5) brightness(0.65) contrast(1.1) sepia(0.4) hue-rotate(70deg)",
            }}
          />
          {/* Green tint overlay to simulate dirty/algae water */}
          <div className="absolute inset-0 bg-green-900/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-yellow-900/15 mix-blend-overlay" />
        </div>
      </div>

      {/* Slider line */}
      <div
        className="absolute top-0 bottom-0 z-10 w-1 bg-white shadow-lg"
        style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-lg">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M7 4L3 10L7 16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13 4L17 10L13 16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 z-10 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow">
        ANTES
      </div>
      <div className="absolute top-4 right-4 z-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow">
        DEPOIS
      </div>
    </div>
  );
}

const transformations = [
  {
    image: "/images/after-1.jpg",
    title: "Residencia Vila Nova",
    description:
      "Piscina com agua verde e acumulo de algas transformada em um oasis cristalino.",
  },
  {
    image: "/images/after-2.jpg",
    title: "Condominio Jardins",
    description:
      "Recuperacao completa com troca de revestimento e sistema de filtracao renovado.",
  },
  {
    image: "/images/after-3.jpg",
    title: "Casa de Campo",
    description:
      "Tratamento de choque e limpeza profunda apos periodo prolongado sem manutencao.",
  },
];

export function BeforeAfter() {
  return (
    <section id="transformacoes" className="bg-secondary py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Transformacoes
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Veja o antes e depois dos nossos trabalhos
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Arraste o controle deslizante para comparar o estado das piscinas
            antes e depois da nossa intervencao profissional.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {transformations.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
              <BeforeAfterSlider
                image={item.image}
                imageAlt={item.title}
              />
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
