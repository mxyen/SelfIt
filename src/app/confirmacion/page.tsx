"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { OCCASIONS_LIST } from "@/data/occasions";

function ConfirmacionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawName = searchParams.get("nombreConjunto");
  const nombreConjunto = rawName ? rawName.trim() : "";

  const matchedOutfit = OCCASIONS_LIST.flatMap((o) => o.outfits).find(
    (outfit) => outfit.name.toLowerCase() === nombreConjunto.toLowerCase()
  );

  const handleReturn = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/ocasiones");
    }
  };

  if (!nombreConjunto) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-beige bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-beige/60 text-burgundy">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-charcoal">
            Aún no has seleccionado un conjunto
          </h1>
          <p className="mt-3 text-base text-charcoal/80">
            Para ver la confirmación, primero explora una ocasión y elige una de las propuestas disponibles.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleReturn}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-burgundy px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-charcoal"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Volver a los conjuntos</span>
            </button>
            <Link
              href="/ocasiones"
              className="inline-flex items-center justify-center rounded-xl border border-beige px-6 py-3.5 text-sm font-medium text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              Ir a ocasiones
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="overflow-hidden rounded-3xl border border-beige bg-white p-6 shadow-sm sm:p-10">
        <div className="text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/10 text-burgundy">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <h1 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal">
            ¡Excelente elección!
          </h1>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
            Tu conjunto elegido
          </p>

          <div className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-ivory border border-beige px-6 py-3">
            <Sparkles className="h-4 w-4 text-burgundy shrink-0" />
            <span className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
              {matchedOutfit ? matchedOutfit.name : nombreConjunto}
            </span>
          </div>
        </div>

        {matchedOutfit && (
          <div className="mt-8 mx-auto max-w-md overflow-hidden rounded-2xl border border-beige bg-ivory">
            <div className="aspect-[4/5] w-full overflow-hidden bg-beige/40">
              <img
                src={matchedOutfit.image}
                alt={matchedOutfit.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-4 text-center">
              <p className="text-sm text-charcoal/80">{matchedOutfit.description}</p>
            </div>
          </div>
        )}

        <p className="mt-8 mx-auto max-w-xl text-center text-base sm:text-lg leading-relaxed text-charcoal/85">
          Esperamos que disfrutes tu ocasión con este look. ¡La confianza también es parte de tu estilo!
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={handleReturn}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-burgundy px-7 py-3.5 text-sm sm:text-base font-medium text-white shadow-sm transition-colors hover:bg-charcoal focus:outline-none focus:ring-2 focus:ring-burgundy focus:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a los conjuntos</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmacionPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-center font-serif text-xl text-charcoal">
          Cargando tu selección...
        </div>
      }
    >
      <ConfirmacionContent />
    </Suspense>
  );
}
