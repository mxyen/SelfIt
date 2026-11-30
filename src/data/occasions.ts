export interface Outfit {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface OccasionData {
  slug: string;
  title: string;
  subtitle: string;
  cardDescription: string;
  coverImage: string;
  outfits: [Outfit, Outfit];
}

export const OCCASIONS_DATA: Record<string, OccasionData> = {
  entrevista: {
    slug: "entrevista",
    title: "Entrevista de trabajo",
    subtitle: "Proyecta seguridad, profesionalismo y confianza desde el primer momento.",
    cardDescription: "Conjuntos formales y casuales profesionales para causar una excelente primera impresión.",
    coverImage: "/images/outfits/entrevista_formal.webp",
    outfits: [
      {
        id: "entrevista-formal",
        name: "Formal y profesional",
        image: "/images/outfits/entrevista_formal.webp",
        description:
          "Saco azul marino, blusa blanca y pantalón negro. Ideal para entrevistas en empresas con códigos de vestimenta formales.",
      },
      {
        id: "entrevista-casual",
        name: "Profesional casual",
        image: "/images/outfits/entrevista_casual.webp",
        description:
          "Pantalón beige, camisa lisa y cárdigan. Ideal para ambientes laborales casuales.",
      },
    ],
  },
  "evento-formal": {
    slug: "evento-formal",
    title: "Evento formal",
    subtitle: "Encuentra el equilibrio entre elegancia y sofisticación.",
    cardDescription: "Propuestas de sastrería y gala pensadas para ceremonias, cenas y recepciones especiales.",
    coverImage: "/images/outfits/evento_vestido.webp",
    outfits: [
      {
        id: "evento-traje",
        name: "Elegancia clásica",
        image: "/images/outfits/evento_traje.webp",
        description:
          "Traje oscuro y zapatos de vestir. Ideal para ceremonias y eventos formales.",
      },
      {
        id: "evento-vestido",
        name: "Estilo sofisticado",
        image: "/images/outfits/evento_vestido.webp",
        description:
          "Vestido midi y calzado de vestir. Ideal para una cena formal.",
      },
    ],
  },
  "salida-casual": {
    slug: "salida-casual",
    title: "Salida casual",
    subtitle: "Comodidad y estilo para disfrutar tus actividades cotidianas.",
    cardDescription: "Opciones versátiles, frescas y relajadas para paseos, comidas y planes de día.",
    coverImage: "/images/outfits/salida_comida.webp",
    outfits: [
      {
        id: "salida-jeans",
        name: "Casual urbano",
        image: "/images/outfits/salida_jeans.webp",
        description:
          "Jeans rectos, camiseta lisa y tenis. Ideal para paseos.",
      },
      {
        id: "salida-comida",
        name: "Casual relajado",
        image: "/images/outfits/salida_comida.webp",
        description:
          "Pantalón de algodón, camisa ligera y tenis. Ideal para salir a comer.",
      },
    ],
  },
  graduacion: {
    slug: "graduacion",
    title: "Fiesta de graduación escolar",
    subtitle: "Celebra este momento especial con un conjunto que vaya con la ocasión.",
    cardDescription: "Estilos festivos tanto para ceremonias de día como para recepciones nocturnas.",
    coverImage: "/images/outfits/graduacion_noche.webp",
    outfits: [
      {
        id: "graduacion-noche",
        name: "Graduación de noche",
        image: "/images/outfits/graduacion_noche.webp",
        description:
          "Pantalón oscuro, camisa y saco. Ideal para celebraciones nocturnas.",
      },
      {
        id: "graduacion-dia",
        name: "Graduación de día",
        image: "/images/outfits/graduacion_dia.webp",
        description:
          "Vestido midi o conjunto de pantalón y blusa con calzado cómodo. Ideal para celebraciones durante el día.",
      },
    ],
  },
  "presentacion-escolar": {
    slug: "presentacion-escolar",
    title: "Presentación escolar",
    subtitle: "Destaca frente al grupo con una imagen cuidada y apropiada.",
    cardDescription: "Alternativas académicas pulcras para exposiciones, defensas de proyecto y ferias escolares.",
    coverImage: "/images/outfits/presentacion_formal.webp",
    outfits: [
      {
        id: "presentacion-formal",
        name: "Formal académico",
        image: "/images/outfits/presentacion_formal.webp",
        description:
          "Pantalón de vestir, camisa y mocasines. Ideal para exponer frente al grupo.",
      },
      {
        id: "presentacion-casual",
        name: "Casual académico",
        image: "/images/outfits/presentacion_casual.webp",
        description:
          "Pantalón chino, polo lisa y calzado cerrado. Ideal para ferias escolares.",
      },
    ],
  },
};

export const OCCASIONS_LIST: OccasionData[] = [
  OCCASIONS_DATA["entrevista"],
  OCCASIONS_DATA["evento-formal"],
  OCCASIONS_DATA["salida-casual"],
  OCCASIONS_DATA["graduacion"],
  OCCASIONS_DATA["presentacion-escolar"],
];
