"use client";

type SocialProofProps = {
  eventsLabel?: string;
  yearsLabel?: string;
  ratingValue?: number;
  ratingSource?: string;
  testimonial?: { quote: string; author: string; role?: string };
  logos?: { src: string; alt: string }[];
};

const BRAND = { base: "#8a303a" };

export default function SocialProof({
  eventsLabel = "+200 eventos realizados",
  yearsLabel = "+20 anos de experiência",
  ratingValue = 4.9,
  ratingSource = "Google",
  testimonial = {
    quote: "Organização perfeita e sabor incrível. Recomendo de olhos fechados.",
    author: "Mariana A.",
    role: "Evento corporativo",
  },
  logos = [],
}: SocialProofProps) {
  return (
    <section aria-label="Prova social" className="relative">
      <div className="mx-auto max-w-6xl px-6 py-8">
        {/* Linha de métricas */}
        <div className="grid items-center gap-6 sm:grid-cols-3">
          <div className="text-center">
            <span
              className="block text-2xl font-bold tracking-tight"
              style={{ color: BRAND.base }}
            >
              {eventsLabel}
            </span>
            <span className="mt-1 block text-sm text-slate-600">Eventos realizados</span>
          </div>

          <div className="text-center">
            <span
              className="block text-2xl font-bold tracking-tight"
              style={{ color: BRAND.base }}
            >
              {yearsLabel}
            </span>
            <span className="mt-1 block text-sm text-slate-600">Experiência no mercado</span>
          </div>

          <div className="text-center">
            <span className="block text-2xl font-bold tracking-tight text-slate-900">
              {ratingValue.toFixed(1)}
            </span>
            <span className="mt-1 block text-sm text-slate-600">
              Avaliação média no {ratingSource}
            </span>
            <div className="mt-2 flex items-center justify-center gap-1 text-[13px]" aria-label={`${ratingValue.toFixed(1)} de 5`}>
              <span className="select-none" style={{ color: BRAND.base }}>★★★★★</span>
              <span className="text-slate-500">/ 5</span>
            </div>
          </div>
        </div>

        {/* Logos (opcional) */}
        {logos.length > 0 && (
          <div className="mt-8 border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {logos.map((logo, idx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={idx}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 w-auto grayscale opacity-80 hover:opacity-100"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        )}

        {/* Depoimento compacto (opcional) */}
        {testimonial && testimonial.quote && (
          <figure className="mt-8 border-t border-slate-200 pt-6">
            <blockquote className="text-center text-sm italic text-slate-700">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              {testimonial.author}
              {testimonial.role && <span className="text-slate-400"> • {testimonial.role}</span>}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
