"use client";
import Image from "next/image";
import React from "react";

type MediaItem = {
  src: string;
  alt: string;
  ratio?: "square" | "landscape" | "portrait";
  isVideo?: boolean; // ✅ permite vídeo no grid
};

type AboutBuffetProps = {
  title?: string;
  subtitle?: string;
  bullets?: string[];
  images?: MediaItem[];
};

const BRAND = { base: "#8a303a" };

export default function AboutBuffet({
  title = "Sobre o Restaurante & Buffet",
  subtitle =
    "Gastronomia autoral com execução impecável para eventos sociais e corporativos — do cardápio à equipe, tudo pensado para você aproveitar sem preocupações.",
  bullets = [
    "Equipe treinada e uniformizada",
    "Cardápio personalizável",
    "Pagamento facilitado",
    "Montagem e serviço completos no local",
  ],
  images = [
    { src: "/img/buffet/image2.jpeg", alt: "Buffet montado", ratio: "portrait" },
    { src: "/img/persons/equipe.jpeg", alt: "Equipe em evento", ratio: "landscape" },
    { src: "/img/buffet/imagem3.jpeg", alt: "Detalhe da cozinha", ratio: "portrait" },
    { src: "/img/buffet/empratados.jpeg", alt: "Pratos empratados", ratio: "landscape" },
    // { src: "/video/buffet/montagem-mesa.mp4", alt: "Montagem de mesa", ratio: "landscape", isVideo: true }, 
    // { src: "/img/buffet/imagem3.jpeg", alt: "Equipe uniformizada", ratio: "square" },
  ],
}: AboutBuffetProps) {
  return (
    <section aria-label="Sobre o Restaurante e Buffet" className="relative">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 py-12 md:grid-cols-2 md:py-16">
        {/* Coluna de texto */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{title}</h2>
          <p className="mt-3 text-pretty text-base leading-relaxed text-slate-700 md:text-lg">{subtitle}</p>

          {/* Bullets minimalistas */}
          <ul className="mt-6 space-y-3">
            {bullets.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-800">
                <CheckMark />
                <span className="text-sm md:text-base">{item}</span>
              </li>
            ))}
          </ul>

          {/* Nota rápida opcional */}
          <p className="mt-6 text-sm text-slate-500">
            * Atendemos eventos sociais e corporativos com equipes dedicadas, logística própria e cardápios sazonais.
          </p>
        </div>

        {/* Coluna de mídia – grade responsiva com variação de proporções */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {images.map((img, idx) => (
            <figure
              key={idx}
              className={cn(
                "relative overflow-hidden rounded-xl bg-slate-100",
                ratioToClass(img.ratio || "square"),
              )}
            >
              {img.isVideo ? (
                <video
                  src={img.src}
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 33vw, 33vw"
                  className="object-cover transition-transform duration-500 will-change-transform hover:scale-[1.03]"
                  priority={idx < 3}
                />
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ratioToClass(ratio: "square" | "landscape" | "portrait") {
  switch (ratio) {
    case "landscape":
      return "col-span-3 aspect-[16/9] md:col-span-2";
    case "portrait":
      return "col-span-1 aspect-[3/4]";
    default:
      return "col-span-1 aspect-square";
  }
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function CheckMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="mt-0.5 h-5 w-5 flex-none"
      style={{ color: BRAND.base }}
    >
      <path
        fill="currentColor"
        d="M9.55 16.15 5.4 12l1.4-1.4 2.75 2.75 7.05-7.05 1.4 1.4z"
      />
    </svg>
  );
}
