"use client";
import React from "react";

/**
 * ServicesEvents – Seção de Serviços / Tipos de Evento
 * Versão minimalista com VÍDEO no topo de cada card e CTA via WhatsApp.
 * Paleta: #8a303a (BRAND.base)
 *
 * Props:
 * - items: { title: string; description: string; videoSrc: string }[]
 * - title?: string
 * - subtitle?: string
 */

type ServiceItem = { title: string; description: string; videoSrc: string };

type ServicesEventsProps = {
  items?: ServiceItem[];
  title?: string;
  subtitle?: string;
};

const BRAND = { base: "#8a303a" };
const WHATS_NUMBER = "5516992076461";

export default function ServicesEvents({
  title = "Serviços e Tipos de Evento",
  subtitle = "Oferecemos uma variedade de serviços para atender às suas necessidades de eventos.",
  items = [
    {
      title: "Eventos corporativos",
      description: "Coffee, almoço executivo e coquetel. Logística sob demanda.",
      videoSrc: "/video/type-events/corporativo.mp4",
    },
    {
      title: "Casamentos",
      description: "Buffet completo, ilha de antepastos e equipe treinada.",
      videoSrc: "/video/type-events/casamentos.mp4",
    },
    {
      title: "Aniversários",
      description: "Do infantil ao adulto: finger foods, mini porções e jantar.",
      videoSrc: "/video/type-events/aniversarios.mp4",
    },
    {
      title: "Chá de bebê/revelação",
      description: "Cardápios delicados e serviço atento aos detalhes.",
      videoSrc: "/video/type-events/cha-bebe.mp4",
    },
    {
      title: "Coffee break",
      description: "Cafés, salgados e itens frescos.",
      videoSrc: "/video/type-events/coffeebreak.mp4",
    },
    {
      title: "Coquetel",
      description: "Finger foods e mini sobremesas.",
      videoSrc: "/video/type-events/coquetel.mp4",
    },
  ],
}: ServicesEventsProps) {
  const makeWhatsHref = (eventTitle: string) => {
    const msg = `Quero ver cardápios para evento ${eventTitle}`;
    return `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section aria-label="Serviços / Tipos de Evento" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {/* Cabeçalho */}
        <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 md:text-lg">{subtitle}</p>
        </div>

        {/* Grid de cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <article
              key={idx}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300"
            >
              {/* Vídeo 16:9 minimalista no topo */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                <video
                  src={item.videoSrc}
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Corpo do card */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>

                {/* CTA WhatsApp */}
                <a
                  href={makeWhatsHref(item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                  style={{ backgroundColor: BRAND.base }}
                  aria-label={`Ver cardápios para ${item.title} no WhatsApp`}
                >
                  Ver cardápios para {item.title}
                  <ArrowIcon />
                </a>
              </div>

              {/* Borda de foco/hover sutil */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl ring-0 transition group-hover:ring-1"
                style={{ boxShadow: `inset 0 0 0 1px ${BRAND.base}22` }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Icons ================= */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}