import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import PwaRegister from "@/components/PwaRegister";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vestir para la Ocasión",
  description:
    "Descubre propuestas de estilo diseñadas para cada momento. Compara dos alternativas y encuentra el look ideal para ti.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Vestir para la Ocasión",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192x192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#814D59",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-burgundy selection:text-white">
        <PwaRegister />
        <header className="sticky top-0 z-30 border-b border-beige bg-ivory/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-charcoal transition-opacity hover:opacity-85"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-burgundy text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
                  Boutique Editorial
                </span>
                <span className="font-serif text-xl font-semibold leading-none">
                  Vestir para la Ocasión
                </span>
              </div>
            </Link>

            <nav aria-label="Navegación principal" className="flex items-center gap-3 sm:gap-5">
              <Link
                href="/"
                className="text-sm font-medium text-charcoal/80 transition-colors hover:text-burgundy"
              >
                Inicio
              </Link>
              <Link
                href="/ocasiones"
                className="rounded-full bg-beige/70 px-4 py-1.5 text-sm font-medium text-charcoal transition-colors hover:bg-burgundy hover:text-white"
              >
                Ocasiones
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-beige bg-white/70 py-6 text-center text-xs text-charcoal/70">
          <div className="mx-auto max-w-6xl px-4">
            <p className="font-serif text-sm text-charcoal">
              Vestir para la Ocasión — Asesoría Editorial de Estilo
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
