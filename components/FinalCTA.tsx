"use client";
import React from "react";

/**
 * FinalCTA – Encerramento da página (última chance de conversão)
 * - Headline + subtítulo
 * - Botão principal (WhatsApp)
 * - Botão secundário (Ver cardápio PDF)
 * - Fundo com gradiente baseado em #8a303a
 *
 * Uso:
 *   <FinalCTA />
 */

const BRAND = { base: "#8a303a", baseRgb: "138,48,58" };
const WHATS_NUMBER = "5516992076461"; // troque se necessário
const PDF_URL = "/docs/cardapio.pdf"; // coloque seu arquivo em /public/docs/

export default function FinalCTA() {
  return (
    <section
      aria-label="Convite final para orçamento"
      className="relative"
      style={{
        background: `
          radial-gradient(95% 140% at 0% 0%, rgba(${BRAND.baseRgb},0.28) 0%, rgba(${BRAND.baseRgb},0) 55%),
          radial-gradient(70% 120% at 100% 10%, rgba(${BRAND.baseRgb},0.22) 0%, rgba(${BRAND.baseRgb},0) 60%),
          linear-gradient(135deg, ${shade(BRAND.base, -12)} 0%, ${shade(
          BRAND.base,
          -20
        )} 45%, ${shade(BRAND.base, -24)} 100%)
        `,
      }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16 text-center md:py-20">
        <h2 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
          Vamos montar seu evento perfeito?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 md:text-base">
          Responda algumas perguntas e receba um orçamento em até <strong>10 minutos</strong>.
        </p>

        <div className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3 sm:flex-row">
          {/* Botão principal – WhatsApp */}
          <a
            href={makeWhatsHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition focus:outline-none focus:ring-2 focus:ring-white/50 sm:w-auto"
            style={{ backgroundColor: BRAND.base }}
            aria-label="Iniciar orçamento pelo WhatsApp"
          >
            <WhatsIcon className="h-5 w-5" />
            Falar no WhatsApp
          </a>

          {/* Botão secundário – Ver PDF */}
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white/90 backdrop-blur-sm transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white/40 sm:w-auto"
            aria-label="Ver cardápio em PDF"
          >
            <PdfIcon className="h-5 w-5" />
            Ver cardápio (PDF)
          </a>
        </div>

        {/* Selo / prova social opcional */}
        <ul className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-white/70">
          <li className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Resposta rápida
          </li>
          <li className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Personalização total do cardápio
          </li>
          <li className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Equipe e estrutura inclusas
          </li>
        </ul>
      </div>

      {/* brilho sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(40% 30% at 50% 0%, rgba(255,255,255,0.12), transparent 70%)",
          filter: "blur(10px)",
        }}
      />
    </section>
  );
}

/* ===== Ícones ===== */
function WhatsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M20.5 11.5a8.5 8.5 0 0 1-12.41 7.54L4 20l1.07-3.87A8.5 8.5 0 1 1 20.5 11.5Z"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeWidth="1.5"
      />
      <path
        d="M8.5 9.5c.2-.4.4-.5.7-.5.3 0 .6 0 .8.4.2.4.7 1.2.7 1.3 0 .1 0 .2-.1.3l-.3.3c-.1.1-.2.2 0 .5.2.2.9 1.3 2.1 1.8 1 .4 1.2.3 1.4.1l.4-.4c.1-.1.2-.1.3 0 .1 0 1 .5 1.2.6.3.1.4.2.4.3 0 .2-.1 1.1-.7 1.5-.6.4-1.2.5-2 .3-1.3-.3-2.9-1.2-4-2.3-1.1-1.1-1.9-2.7-2.2-4-.2-.8-.1-1.4.3-2Z"
        fill="currentColor"
      />
    </svg>
  );
}
function PdfIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.5" />
      <path d="M14 2v6h6" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.5" />
      <path d="M8 13h3M8 17h8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* ===== Helpers ===== */
function makeWhatsHref() {
  const msg =
    "Olá! Quero um orçamento rápido e personalizado para o meu evento.";
  return `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(msg)}`;
}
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
