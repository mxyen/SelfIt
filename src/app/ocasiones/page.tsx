import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles, Coffee, GraduationCap, BookOpen } from "lucide-react";
import { OCCASIONS_LIST } from "@/data/occasions";

const OCCASION_ICONS: Record<string, React.ReactNode> = {
  entrevista: <Briefcase className="h-5 w-5 text-burgundy" />,
  "evento-formal": <Sparkles className="h-5 w-5 text-burgundy" />,
  "salida-casual": <Coffee className="h-5 w-5 text-burgundy" />,
  graduacion: <GraduationCap className="h-5 w-5 text-burgundy" />,
  "presentacion-escolar": <BookOpen className="h-5 w-5 text-burgundy" />,
};

export default function OcasionesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-10 text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
          Catálogo de Momentos
        </span>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal">
          ¿Para qué ocasión necesitas un conjunto?
        </h1>
        <p className="mt-3 text-base sm:text-lg text-charcoal/80">
          Selecciona el momento y descubre nuestras recomendaciones.
        </p>
      </header>

      <section
        aria-label="Lista de ocasiones"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {OCCASIONS_LIST.map((occasion) => (
          <Link
            key={occasion.slug}
            href={`/ocasiones/${occasion.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-beige bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-burgundy hover:shadow-md"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige/40">
              <img
                src={occasion.coverImage}
                alt={occasion.title}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm">
                {OCCASION_ICONS[occasion.slug]}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal group-hover:text-burgundy transition-colors">
                  {occasion.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {occasion.subtitle}
                </p>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-burgundy">
                <span>Ver 2 propuestas</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
