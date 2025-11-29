"use client";
import React from "react";



const BRAND = { base: "#8a303a", baseRgb: "138,48,58" };
const WHATS_NUMBER = "5516992076461";

const STEPS = [
  {
    title: "Você seleciona o tipo de evento / cardápio",
    desc: "Conte o estilo do seu evento e o que você imagina para o menu.",
  },
  {
    title: "Informamos valores e opções",
    desc: "Apresentamos combinações e condições sob medida, sem revelar o cardápio no site.",
  },
  {
    title: "Fechamos contrato e cuidamos de tudo",
    desc: "Equipe, mise en place, utensílios e coordenação — tudo com a nossa logística.",
  },
  {
    title: "Você aproveita o evento",
    desc: "Execução impecável para que você foque no que importa: celebrar.",
  },
];

export default function HireProcess() {
  return (
    <section
      aria-label="Processo de contratação"
      className="relative"
      style={{
        background: `
          radial-gradient(100% 140% at 0% 0%, rgba(${BRAND.baseRgb},0.28) 0%, rgba(${BRAND.baseRgb},0) 55%),
          radial-gradient(70% 120% at 100% 10%, rgba(${BRAND.baseRgb},0.22) 0%, rgba(${BRAND.baseRgb},0) 60%),
          linear-gradient(135deg, ${shade(BRAND.base, -12)} 0%, ${shade(
          BRAND.base,
          -20
        )} 45%, ${shade(BRAND.base, -24)} 100%)
        `,
      }}
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* Cabeçalho */}
        <header className="mb-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Processo de contratação
          </h2>
          <p className="mt-2 text-white/80">
            Simples, transparente e pensado para aumentar sua segurança na hora de contratar.
          </p>
        </header>

        {/* Wrapper com a linha curva atrás */}
        <div className="relative">
          {/* Linha orgânica (decorativa) */}
          <CurveBackground />

          {/* Passos */}
          <ol className="relative grid gap-6 md:grid-cols-2">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                className="group relative flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:bg-white/10"
              >
                {/* Check animado */}
                <span className="relative mt-0.5 flex h-11 w-11 flex-none items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full opacity-60"
                    style={{
                      background: `radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)`,
                      filter: "blur(4px)",
                    }}
                    aria-hidden
                  />
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20"
                    style={{ background: "rgba(255,255,255,0.07)" }}
                    aria-hidden
                  >
                    <CheckIcon className="h-5 w-5 text-white animate-[pop_420ms_ease-out]" />
                  </span>
                </span>

                {/* Texto */}
                <div>
                  <h3 className="text-base md:text-lg font-semibold text-white">
                    <span className="mr-2 rounded-md px-1.5 py-0.5 text-xs font-bold tracking-wider text-white/80"
                      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80">{s.desc}</p>
                </div>

                {/* realce no hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-0 transition group-hover:ring-1"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.16)" }}
                />
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="mt-10 flex items-center justify-center">
          <a
            href={makeWhatsHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition focus:outline-none focus:ring-2 focus:ring-white/50"
            style={{ backgroundColor: BRAND.base }}
            aria-label="Começar agora no WhatsApp"
          >
            Começar agora
            <ArrowIcon />
          </a>
        </div>
      </div>

      {/* styles-chave para a animação do check */}
      <style jsx>{`
        @keyframes pop {
          0% { transform: scale(0.6); opacity: 0; }
          60% { transform: scale(1.08); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}

/* ===== Linha orgânica (SVG) ===== */
function CurveBackground() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute -top-6 left-0 hidden h-[120%] w-full md:block"
      viewBox="0 0 1200 600"
      fill="none"
    >
      <path
        d="M60,80 C240,40 320,160 480,140 C640,120 720,40 900,100 C1080,160 1040,260 1140,300"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M60,200 C220,160 330,230 500,210 C680,188 760,120 930,170 C1090,220 1050,300 1145,340"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ===== Ícones ===== */
function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeOpacity="0.25" />
      <path d="M7 12.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ===== Helpers ===== */
function makeWhatsHref() {
  const msg = "Olá! Quero iniciar o processo de contratação e receber as opções.";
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
