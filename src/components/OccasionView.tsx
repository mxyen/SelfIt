import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import OutfitCard from "@/components/OutfitCard";
import type { OccasionData } from "@/data/occasions";

interface OccasionViewProps {
  occasion: OccasionData;
}

export default function OccasionView({ occasion }: OccasionViewProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6">
        <Link
          href="/ocasiones"
          className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a las ocasiones</span>
        </Link>
      </div>

      <header className="mb-10 text-center sm:text-left">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
          Selección de Estilo
        </span>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal">
          {occasion.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base sm:text-lg text-charcoal/80">
          {occasion.subtitle}
        </p>
      </header>

      <section
        aria-label={`Propuestas de conjuntos para ${occasion.title}`}
        className="grid grid-cols-1 gap-8 md:grid-cols-2"
      >
        {occasion.outfits.map((outfit) => (
          <OutfitCard key={outfit.id} outfit={outfit} />
        ))}
      </section>

      <div className="mt-10 flex justify-center sm:justify-start">
        <Link
          href="/ocasiones"
          className="inline-flex items-center gap-2 rounded-xl border border-charcoal/20 bg-white px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a las ocasiones</span>
        </Link>
      </div>
    </div>
  );
}
