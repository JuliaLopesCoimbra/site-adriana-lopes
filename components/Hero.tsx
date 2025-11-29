"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import React from "react";

/**
 * HeroBuffet – seção de destaque para restaurante/buffet de festas
 * Paleta base: #8a303a (vinho avermelhado)
 *
 * Props principais:
 * - bgSrc: imagem de fundo (caminho público ou URL)
 * - headline, subheadline: textos de destaque
 * - primaryHref: link do CTA principal (WhatsApp/orçamento)
 * - secondaryHref: link do CTA secundário (cardápio/pacotes)
 */

type HeroBuffetProps = {
  bgSrc: string;
  headline?: string;
  subheadline?: string;
  primaryHref?: string;
  secondaryHref?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  /** Caso prefira controlar o clique manualmente (ex.: abrir modal) */
  onPrimaryClick?: () => void;
};

const BRAND = {
  base: "#8a303a",
};

export default function HeroBuffet({
  bgSrc,
  headline = "Buffet completo para eventos sociais e corporativos",
  subheadline = "Gastronomia impecável, serviço profissional, tudo do jeitinho que você sonhou.",
  primaryHref = "https://wa.me/5599999999999?text=Olá%2C%20quero%20um%20orçamento%20para%20meu%20evento",
  secondaryHref = "#cardapio",
  primaryLabel = "Pedir orçamento",
  secondaryLabel = "Ver cardápio e pacotes",
  onPrimaryClick,
}: HeroBuffetProps) {
  return (
    <header
      className="relative isolate min-h-[78svh] overflow-hidden"
      aria-label="Seção de destaque do buffet"
      style={{
        // Fallback sólido da paleta caso a imagem demore a carregar
        backgroundColor: BRAND.base,
      }}
    >
      {/* Imagem de fundo */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={bgSrc}
          alt="Mesa posta e buffet montado em um evento"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 100vw"
          className="object-cover object-center"
        />

        {/* Overlay com blend para leitura do texto */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              // degradê central mais suave, cantos escurecidos para contraste
              "radial-gradient(1200px 700px at 50% 35%, rgba(0,0,0,0.20), rgba(0,0,0,0.55)), linear-gradient(to bottom, rgba(138,48,58,0.48), rgba(0,0,0,0.55))",
            mixBlendMode: "multiply",
          }}
        />

        {/* Sutil textura/bokeh opcional por cima do overlay */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(800px 400px at 10% 10%, rgba(255,255,255,0.06), transparent 60%), radial-gradient(700px 380px at 90% 25%, rgba(255,255,255,0.05), transparent 60%)",
          }}
        />
      </div>

      {/* Conteúdo */}
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center md:py-28">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide"
          style={{
            borderColor: "#ffffff50",
            color: "#ffeaea",
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04))",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#ffd1d6" }} />
          Restaurante & Buffet 
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="max-w-4xl text-balance text-4xl font-extrabold leading-tight text-white drop-shadow-sm md:text-6xl"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-white/90 md:text-lg"
        >
          {subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          {/* CTA Principal */}
          {onPrimaryClick ? (
            <button
              onClick={onPrimaryClick}
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-lg ring-1 transition focus:outline-none focus-visible:ring-2 md:text-base"
              style={{
                backgroundColor: BRAND.base,
                color: "#fff",
                boxShadow: "0 10px 30px -10px rgba(138,48,58,0.8)",
                borderColor: "#ffffff20",
              }}
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden />
              {primaryLabel}
            </button>
          ) : (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-lg ring-1 transition focus:outline-none focus-visible:ring-2 md:text-base"
              style={{
                backgroundColor: BRAND.base,
                color: "#fff",
                boxShadow: "0 10px 30px -10px rgba(138,48,58,0.8)",
                borderColor: "#ffffff20",
              }}
              aria-label={`${primaryLabel} no WhatsApp`}
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden />
              {primaryLabel}
            </a>
          )}

          {/* CTA Secundário */}
          <a
            href={secondaryHref}
            className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold ring-1 transition md:text-base"
            style={{
              color: "#fff",
              borderColor: "#ffffff60",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.06))",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
            }}
          >
            {secondaryLabel}
          </a>
        </motion.div>

        {/* Selo de confiança / prova social */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-white/80 md:text-sm"
        >
          <span>Mais de 1000 eventos realizados</span>
          <span className="opacity-30">•</span>
          <span>Equipe treinada e certificada</span>
          <span className="opacity-30">•</span>
          <span>Cardápios personalizados</span>
        </motion.div>
      </div>

      {/* Curva decorativa inferior da cor da marca (opcional) */}
      <svg
        aria-hidden
        className="pointer-events-none block w-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,64 C180,120 420,0 720,48 C1020,96 1260,24 1440,64 L1440,120 L0,120 Z"
          fill={BRAND.base}
          fillOpacity="0.85"
        />
      </svg>
    </header>
  );
}
