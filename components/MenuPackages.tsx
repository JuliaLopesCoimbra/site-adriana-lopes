"use client";
import React from "react";

/**
 * MenuOverview – Visão geral do buffet (sem cardápio nem preços)
 * - Mostra somente categorias/escopo: Entradas, Frios, Empratados, Jantar, Bebidas à parte
 * - CTA para solicitar detalhes (WhatsApp por padrão)
 * - Fundo com gradiente #8a303a (discreto, elegante)
 *
 * Uso:
 *   <MenuOverview />
 */

const BRAND = {
  base: "#8a303a",
  baseRgb: "138,48,58",
  textOnBrand: "#fff",
};
const WHATS_NUMBER = "5516992076461";

export default function MenuOverview() {
  return (
    <section
      aria-label="Cardápio / Pacotes – Visão geral"
      className="relative"
      style={{
        background: `
          radial-gradient(80% 140% at 0% 0%, rgba(${BRAND.baseRgb},0.28) 0%, rgba(${BRAND.baseRgb},0) 55%),
          radial-gradient(65% 120% at 100% 10%, rgba(${BRAND.baseRgb},0.22) 0%, rgba(${BRAND.baseRgb},0) 60%),
          linear-gradient(135deg, ${shade(BRAND.base, -10)} 0%, ${shade(
          BRAND.base,
          -18
        )} 45%, ${shade(BRAND.base, -22)} 100%)
        `,
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-18">
        {/* Cabeçalho */}
        <header className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Cardápio / Pacotes
          </h2>
          <p className="mt-2 max-w-2xl text-sm md:text-base text-white/80">
            Ao contratar o buffet, você conta com uma estrutura completa de
            serviços culinários e equipe. Os detalhes do cardápio são enviados sob
            consulta para garantir exclusividade.
          </p>
        </header>

        {/* Aviso de confidencialidade */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
            <LockIcon />
            Detalhes e combinações sob consulta
          </span>
        </div>

        {/* Grid de categorias (sem revelar itens) */}
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CategoryCard
            title="Entradas"
            description="Recepção com opções leves e apresentação elegante."
            icon={<StarterIcon />}
          />
          <CategoryCard
            title="Frios"
            description="Seleção de queijos e charcutaria, montagem refinada."
            icon={<CheeseIcon />}
          />
          <CategoryCard
            title="Empratados"
            description="Pratos finalizados e servidos individualmente."
            icon={<PlateIcon />}
          />
          <CategoryCard
            title="Jantar"
            description="Opções completas de jantar para diferentes perfis de evento."
            icon={<DinnerIcon />}
          />
          <CategoryCard
            title="Bebidas à parte"
            description="Serviço de bebidas contratado separadamente."
            icon={<DrinksIcon />}
          />
          <CategoryCard
            title="Equipe & Logística"
            description="Montagem, serviço, utensílios e coordenação do evento."
            icon={<TeamIcon />}
          />
        </ul>

        {/* CTA principal */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={makeWhatsHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-2 focus:ring-white/50"
            style={{ backgroundColor: BRAND.base, color: BRAND.textOnBrand }}
            aria-label="Solicitar detalhes e proposta pelo WhatsApp"
          >
            Quero detalhes e proposta
            <ArrowIcon />
          </a>

          <p className="text-sm text-white/75">
            Sem revelar o cardápio no site — enviamos opções por WhatsApp ou e-mail.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ===== Subcomponentes ===== */
function CategoryCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <li className="group relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:bg-white/10">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10">
        <span className="text-white">{icon}</span>
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/80">{description}</p>

      {/* selo sutil */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl ring-0 transition group-hover:ring-1"
        style={{ boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.16)` }}
      />
    </li>
  );
}

/* ===== CTA helpers ===== */
function makeWhatsHref() {
  const msg =
    "Olá! Quero receber os detalhes do cardápio e uma proposta personalizada.";
  return `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* ===== Ícones (SVGs simples) ===== */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function StarterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="7" cy="12" r="3" />
      <circle cx="17" cy="12" r="3" />
      <path d="M10 12h4" />
    </svg>
  );
}
function CheeseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12l9-7 9 7-9 7-9-7z" />
      <circle cx="9" cy="12" r="1" />
      <circle cx="12" cy="9" r="1" />
      <circle cx="15" cy="13" r="1" />
    </svg>
  );
}
function PlateIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="7" />
      <path d="M5 12h14" />
    </svg>
  );
}
function DinnerIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 3v12a4 4 0 1 0 8 0V3" />
      <path d="M12 7h8" />
    </svg>
  );
}
function DrinksIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 3h18l-7 7v8a2 2 0 1 1-4 0V10L3 3z" />
    </svg>
  );
}
function TeamIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="8" r="3" />
      <path d="M4 21v-2a4 4 0 0 1 4-4h0" />
      <path d="M20 21v-2a4 4 0 0 0-4-4h0" />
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
