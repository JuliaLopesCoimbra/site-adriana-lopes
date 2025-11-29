"use client";
import React from "react";
import Link from "next/link";

/**
 * Footer – Rodapé institucional
 * Inclui:
 *  - Dados da empresa
 *  - Endereço
 *  - Horário de funcionamento
 *  - Redes sociais / contato
 *
 * Uso:
 *   <Footer />
 */

const BRAND = { base: "#8a303a", baseRgb: "138,48,58" };

export default function Footer() {
  return (
    <footer
      className="relative text-white"
      style={{
        background: `
        radial-gradient(80% 120% at 0% 0%, rgba(${BRAND.baseRgb},0.28) 0%, rgba(${BRAND.baseRgb},0) 55%),
        radial-gradient(70% 120% at 100% 10%, rgba(${BRAND.baseRgb},0.22) 0%, rgba(${BRAND.baseRgb},0) 60%),
        linear-gradient(135deg, ${shade(BRAND.base, -12)} 0%, ${shade(
          BRAND.base,
          -20
        )} 45%, ${shade(BRAND.base, -24)} 100%)
      `,
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-14">
        {/* GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* 1 — Empresa */}
          <div>
            <h3 className="text-lg font-semibold">Adriana Lopes • Restaurante & Buffet</h3>
            <p className="mt-3 text-sm text-white/80 leading-relaxed">
              Servimos refeições no local e realizamos eventos com excelência,
              estrutura completa e gastronomia profissional.
            </p>
          </div>

          {/* 2 — Endereço e horário */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/90">
              Endereço
            </h4>
            <p className="text-sm text-white/80 leading-relaxed">
              Av. Chafic Facury, 3714<br />
              Prolongamento Ângela Rosa • Franca — SP
            </p>

            <h4 className="mt-6 mb-2 text-sm font-semibold uppercase tracking-wider text-white/90">
              Horário de funcionamento
            </h4>
            <p className="text-sm text-white/80 leading-relaxed">
              Segunda a sexta<br />
              das <strong>11:00 às 13:30</strong>
            </p>
          </div>

          {/* 3 — Contato e redes */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/90">
              Contato e Redes
            </h4>

            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://instagram.com/adrianalopesrestaurantebuffet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 transition hover:text-white"
                >
                  <InstagramIcon className="h-5 w-5" />
                  @adrianalopesrestaurantebuffet
                </a>
              </li>

              <li className="flex items-center gap-2 text-white/85">
                <MailIcon className="h-5 w-5" />
                <a
                  href="mailto:adrianalopesrestaurante@gmail.com"
                  className="hover:text-white"
                >
                  adrianalopesrestaurante@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="mt-10 h-px w-full bg-white/10" />

        {/* Direitos */}
        <div className="mt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Adriana Lopes Restaurante & Buffet — Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

/* ===== ÍCONES ===== */
function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" />
    </svg>
  );
}

function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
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
