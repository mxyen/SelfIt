import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vestir para la Ocasión",
    short_name: "Vestir",
    description:
      "Descubre propuestas de estilo diseñadas para cada momento. Compara dos alternativas y encuentra el look ideal para ti.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F5F0",
    theme_color: "#814D59",
    lang: "es",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
