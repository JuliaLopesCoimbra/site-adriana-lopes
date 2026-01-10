"use client";
import Image from "next/image";
import React from "react";

/**
 * Differentials – Sessão de diferenciais (bullets/ícones + imagem ao lado)
 * - Visual com gradiente baseado em #8a303a
 * - Ícones SVG detalhados e elegantes
 * - Imagem grande à direita no desktop (acima no mobile)
 * - Animações suaves e efeitos hover sofisticados
 *
 * Uso: <Differentials />
 */

const BRAND = {
  base: "#8a303a",
  baseRgb: "138,48,58",
};

const DIFFERENTIALS = [
  { 
    title: "Gastronomia assinada por chef", 
    icon: <ChefHatIcon />,
    description: "Receitas exclusivas preparadas por chefs especializados"
  },
  { 
    title: "Atendimento no local (garçons inclusos)", 
    icon: <WaiterIcon />,
    description: "Equipe treinada para garantir excelência no serviço"
  },
  { 
    title: "Personalização total do cardápio", 
    icon: <CustomizeIcon />,
    description: "Menu adaptado às suas preferências e necessidades"
  },
  { 
    title: "Equipamentos e estrutura incluídos", 
    icon: <StructureIcon />,
    description: "Tudo necessário para um evento perfeito, sem surpresas"
  },
];

export default function Differentials() {
  return (
    <section
      aria-label="Diferenciais do Buffet"
      className="relative overflow-hidden bg-white"
    >
      {/* Elementos decorativos de fundo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div 
          className="absolute -left-20 -top-20 h-96 w-96 rounded-full opacity-5 blur-3xl"
          style={{ background: `radial-gradient(circle, rgba(${BRAND.baseRgb},0.4), transparent)` }}
        />
        <div 
          className="absolute -right-20 -bottom-20 h-96 w-96 rounded-full opacity-5 blur-3xl"
          style={{ background: `radial-gradient(circle, rgba(${BRAND.baseRgb},0.4), transparent)` }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-16 lg:py-28">
        {/* Coluna de texto / bullets */}
        <div className="space-y-8">
          <header className="space-y-4">
            <div className="inline-block">
              <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-gray-500">
                Por que escolher
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
              Nossos <span style={{ color: BRAND.base }}>Diferenciais</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-gray-600 md:text-lg">
              Garantias e benefícios exclusivos para tornar seu evento inesquecível. 
              Experiência completa do planejamento à execução.
            </p>
          </header>

          <ul className="grid gap-5">
            {DIFFERENTIALS.map((item, index) => (
              <li
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/50 p-5 transition-all duration-300 hover:border-gray-300 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Efeito de brilho no hover */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(${BRAND.baseRgb},0.08), transparent 70%)`
                    }}
                  />
                </div>

                <div className="relative flex items-start gap-4">
                  <div className="relative">
                    <span 
                      className="inline-flex h-12 w-12 flex-none items-center justify-center rounded-xl border-2 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                      style={{
                        borderColor: `${BRAND.base}20`,
                        backgroundColor: `${BRAND.base}08`,
                        color: BRAND.base
                      }}
                    >
                      <span className="transition-transform duration-300 group-hover:scale-110">
                        {item.icon}
                      </span>
                    </span>
                    {/* Ponto decorativo */}
                    <div 
                      className="absolute -right-1 -top-1 h-3 w-3 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ backgroundColor: BRAND.base }}
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-base font-semibold text-gray-900 md:text-lg">
                      {item.title}
                    </p>
                    <p className="text-sm leading-relaxed text-gray-600 md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Linha decorativa */}
                <div 
                  className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r transition-all duration-500 group-hover:w-full"
                  style={{ 
                    background: `linear-gradient(to right, ${BRAND.base}, transparent)`
                  }}
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna da imagem */}
        <div className="relative">
          {/* Container da imagem com efeitos */}
          <div className="relative group">
            {/* Borda decorativa animada */}
            <div 
              className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: `linear-gradient(to right, ${BRAND.base}20, ${BRAND.base}10, ${BRAND.base}20)`
              }}
            />
            
            <div className="relative overflow-hidden rounded-2xl border-2 border-gray-200 bg-gray-50 p-2 shadow-xl transition-all duration-500 group-hover:border-gray-300 group-hover:shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/img/buffet/destaque.jpeg"
                  alt="Produção gastronômica do buffet com apresentação elegante"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />
                {/* Overlay gradiente sutil */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </div>

            {/* Elementos decorativos flutuantes */}
            <div 
              className="pointer-events-none absolute -right-4 -top-4 hidden h-24 w-24 rounded-full blur-2xl transition-transform duration-1000 group-hover:scale-150 md:block"
              style={{ backgroundColor: `${BRAND.base}10` }}
            />
            <div 
              className="pointer-events-none absolute -bottom-4 -left-4 hidden h-32 w-32 rounded-full blur-2xl transition-transform duration-1000 group-hover:scale-150 md:block"
              style={{ backgroundColor: `${BRAND.base}10` }}
            />
          </div>

          {/* Badge decorativo */}
          <div 
            className="absolute -left-4 -top-4 hidden rounded-2xl border px-4 py-2 shadow-lg md:block"
            style={{
              borderColor: `${BRAND.base}30`,
              backgroundColor: `${BRAND.base}08`,
              backdropFilter: 'blur(8px)'
            }}
          >
            <div className="flex items-center gap-2">
              <div 
                className="h-2 w-2 animate-pulse rounded-full"
                style={{ backgroundColor: BRAND.base }}
              />
              <span 
                className="text-sm font-medium"
                style={{ color: BRAND.base }}
              >
                Experiência Premium
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos de animação */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}} />
    </section>
  );
}

/* ===== Ícones (SVGs elegantes e detalhados) ===== */
function ChefHatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c-2 0-4 1.5-4 3.5v2c0 1.5 1 2.5 2 3v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-6c1-.5 2-1.5 2-3v-2c0-2-2-3.5-4-3.5z" />
      <path d="M8 11h8M10 6h4" />
      <circle cx="12" cy="9" r="1" fill="currentColor" />
    </svg>
  );
}

function WaiterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3.5" />
      <path d="M5 21v-3a7 7 0 0 1 14 0v3" />
      <path d="M12 11v10M9 14l3-3 3 3" />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

function CustomizeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <path d="M13 17l4-4 3 3-4 4-3-3z" />
      <circle cx="16" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

function StructureIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="8" rx="2" />
      <rect x="4" y="12" width="16" height="10" rx="2" />
      <path d="M12 2v20M8 10h8M8 16h8" />
      <circle cx="12" cy="7" r="1" fill="currentColor" />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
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
