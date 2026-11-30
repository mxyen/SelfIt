import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import type { Outfit } from "@/data/occasions";

interface OutfitCardProps {
  outfit: Outfit;
}

export default function OutfitCard({ outfit }: OutfitCardProps) {
  const confirmUrl = `/confirmacion?nombreConjunto=${encodeURIComponent(outfit.name)}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-beige shadow-sm hover:shadow-md transition-all duration-300">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-beige/40">
        <img
          src={outfit.image}
          alt={outfit.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium tracking-wide text-charcoal shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-burgundy" />
          <span>Propuesta Editorial</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal tracking-tight">
            {outfit.name}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-charcoal/80">
            {outfit.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-beige/70">
          <Link
            href={confirmUrl}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-burgundy px-5 py-3.5 text-sm sm:text-base font-medium text-white shadow-sm transition-colors hover:bg-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy focus:ring-offset-2"
          >
            <Check className="h-4 w-4" />
            <span>Elegir este conjunto</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
