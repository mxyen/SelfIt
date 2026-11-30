import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-14">
      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-beige bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-ivory border border-beige px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-burgundy">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Curaduría de Moda</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-charcoal sm:text-5xl lg:text-6xl">
            Vestir para la Ocasión
          </h1>

          <p className="mt-3 font-serif text-xl sm:text-2xl font-medium text-burgundy">
            Encuentra un conjunto para tu próxima ocasión
          </p>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-charcoal/80">
            Descubre propuestas de estilo diseñadas para cada momento. Compara dos alternativas y encuentra el look ideal para ti.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href="/ocasiones"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-burgundy px-7 py-4 text-base font-medium text-white shadow-sm transition-all hover:bg-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy focus:ring-offset-2"
            >
              <span>Elegir ocasión</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-beige bg-ivory aspect-[4/5] shadow-sm">
              <img
                src="/images/outfits/evento_vestido.webp"
                alt="Estilo sofisticado para evento formal"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-beige bg-ivory aspect-[4/5] shadow-sm mt-6">
              <img
                src="/images/outfits/entrevista_formal.webp"
                alt="Conjunto formal y profesional"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
