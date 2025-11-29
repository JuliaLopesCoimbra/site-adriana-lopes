"use client";
import Image from "next/image";
import React from "react";

/**
 * Differentials – Sessão de diferenciais (bullets/ícones + imagem ao lado)
 * - Visual com gradiente baseado em #8a303a
 * - Ícones SVG mínimos, acessíveis
 * - Imagem grande à direita no desktop (acima no mobile)
 *
 * Uso: <Differentials />
 */

const BRAND = {
  base: "#8a303a",
  baseRgb: "138,48,58",
};

const DIFFERENTIALS = [
  { title: "Gastronomia assinada por chef", icon: <ChefHatIcon /> },
  { title: "Atendimento no local (garçons inclusos)", icon: <WaiterIcon /> },
  { title: "Personalização total do cardápio", icon: <CustomizeIcon /> },
  { title: "Equipamentos e estrutura incluídos", icon: <StructureIcon /> },
];

export default function Differentials() {
  return (
    <section
      aria-label="Diferenciais do Buffet"
      className="relative"
      style={{
        background: `
          radial-gradient(90% 140% at 0% 0%, rgba(${BRAND.baseRgb},0.28) 0%, rgba(${BRAND.baseRgb},0) 55%),
          radial-gradient(70% 120% at 100% 10%, rgba(${BRAND.baseRgb},0.22) 0%, rgba(${BRAND.baseRgb},0) 60%),
          linear-gradient(135deg, ${shade(BRAND.base, -12)} 0%, ${shade(
          BRAND.base,
          -20
        )} 45%, ${shade(BRAND.base, -24)} 100%)
        `,
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-12">
        {/* Coluna de texto / bullets */}
        <div>
          <header className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Diferenciais
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/80 md:text-base">
              Respostas às principais objeções e garantias para você contratar com
              tranquilidade.
            </p>
          </header>

          <ul className="grid gap-4">
            {DIFFERENTIALS.map((item) => (
              <li
                key={item.title}
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10"
              >
                <span className="mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white">
                  {item.icon}
                </span>
                <p className="text-sm font-medium text-white md:text-base">
                  {item.title}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna da imagem */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-sm">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src="/images/buffet-destaque.jpg"
                alt="Produção gastronômica do buffet com apresentação elegante"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* brilho sutil */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem]"
            style={{
              background: `radial-gradient(40% 40% at 70% 30%, rgba(255,255,255,0.12), transparent 70%)`,
              filter: "blur(20px)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ===== Ícones (SVGs minimalistas) ===== */
function ChefHatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 11a4 4 0 1 1 2-7 4 4 0 1 1 8 0 4 4 0 1 1 2 7" />
      <path d="M6 11v6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6" />
      <path d="M8 15h8" />
    </svg>
  );
}
function WaiterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="8" cy="6" r="3" />
      <path d="M3 21v-2a5 5 0 0 1 10 0v2" />
      <path d="M14 10h7v2h-7zM18 12v6" />
    </svg>
  );
}
function CustomizeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14 17l3-3 4 4-3 3-4-4z" />
    </svg>
  );
}
function StructureIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12h18M7 3h10l4 9H3l4-9z" />
      <path d="M6 12v9h12v-9" />
    </svg>
  );
}

/* ===== Utils ===== */
function shade(hex: string, amount = -10) {
  const [r, g, b] = hexToRgb(hex);
  const nr = clamp(Math.round(r + (amount / 100) * 255), 0, 255);
  const ng = clamp(Math.round(g + (amount / 100) * 255), 0, 255);
  const nb = clamp(Math.round(b + (amount / 100) * 255), 0, 255);
  return `rgb(${nr}, ${ng}, ${nb})`;
}
function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const bigint = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return [r, g, b] as const;
}
function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
