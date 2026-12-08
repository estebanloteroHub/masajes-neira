/**
 * Banco de imágenes del sitio. Placeholders de Unsplash (licencia gratuita) y fotos locales.
 * Para sustituir una foto: cambia `src` aquí; los componentes no se tocan.
 */
export type Media = {
  src: string;
  alt: string;
  /** "contain" para fotos de producto recortadas: se ven enteras sobre el fondo arena */
  fit?: "contain";
};

const producto = (file: string, alt: string): Media => ({ src: `/images/productos/${file}.webp`, alt, fit: "contain" });

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop`;

export const media = {
  heroPoster: { src: "/video/hero-spa-poster.webp", alt: "" },
  heroVideo: { src: "/video/hero-spa.mp4", alt: "Manos aplicando un masaje con aceite caliente" },

  // Categorías
  masajes: { src: unsplash("photo-1741522509438-a120c0bb5e88"), alt: "Manos presionando la espalda durante un masaje" },
  facial: { src: unsplash("photo-1643684391140-c5056cfd3436"), alt: "Rostro con la piel luminosa e hidratada" },
  corporal: { src: unsplash("photo-1618768638775-4e4b35be986e"), alt: "Curva suave de una duna de arena" },

  // Tratamientos
  relajante: { src: unsplash("photo-1639162906614-0603b0ae95fd"), alt: "Masaje relajante en la parte alta de la espalda" },
  descontracturante: { src: unsplash("photo-1741522509438-a120c0bb5e88"), alt: "Presión profunda sobre la espalda" },
  corporalCompleto: { src: unsplash("photo-1745327883508-b6cd32e5dde5"), alt: "Mano deslizándose por la espalda" },
  drenaje: { src: unsplash("photo-1790244145889-d5994927847b"), alt: "Mano presionando suavemente la zona lumbar" },
  maderoterapia: { src: "/images/tratamientos/maderoterapia.webp", alt: "Rodillo de madera sobre la espalda" },
  vendas: { src: unsplash("photo-1748543668709-793b38a2810d"), alt: "Gotas de gel cosmético translúcido" },
  envolturas: { src: unsplash("photo-1748543668687-624e058c367c"), alt: "Gotas doradas de aceite corporal" },
  peeling: { src: unsplash("photo-1613451411906-8a16ffd17cc8"), alt: "Ondas de arena fina" },
  limpiezaBasica: { src: unsplash("photo-1761718210089-ba3bb5ccb54f"), alt: "Tratamiento facial en cabina" },
  limpiezaProfunda: { src: unsplash("photo-1761718209835-c8586b7dcac0"), alt: "Limpieza facial profunda" },
  ritualOro: { src: unsplash("photo-1611169035510-f9af52e6dbe2"), alt: "Aplicación de una mascarilla dorada" },
  diamond: { src: "/images/tratamientos/mascarilla-dorada.webp", alt: "Mascarilla dorada aplicada con pincel sobre el rostro" },
  cocteles: { src: "/images/tratamientos/cabina-aparatologia.webp", alt: "Clienta en cabina con mascarilla durante un tratamiento con aparatología" },
  peelings: { src: "/images/tratamientos/mascarilla-pincel.webp", alt: "Aplicación de un peeling con pincel" },

  // Productos de cabina (fotos propias, material/fotos/productos)
  peelingLactico: producto("peeling-lactico", "Frasco de peeling de ácido láctico al 30 % de Utsukusy"),
  peelingSuccinico: producto("peeling-succinico", "Frasco de peeling de ácido succínico al 5 % de Utsukusy"),
  peelingMandelico: producto("peeling-mandelico", "Frasco de peeling de ácido mandélico de Utsukusy"),
  peelingGlicoFerulic: producto("peeling-glico-ferulic", "Frasco de peeling Glico-Ferulic de Utsukusy"),
  peelingTranexamico: producto("peeling-tranexamico", "Frasco de peeling de ácido tranexámico al 5 % de Utsukusy"),
  peelingPiruvico: producto("peeling-piruvico", "Frasco de peeling de ácido pirúvico de Utsukusy"),
  peelingTriacidos: producto("peeling-triacidos", "Frasco de peeling Triácidos Derma Peel Pro de Utsukusy"),

  // Landing
  signature: { src: unsplash("photo-1613657260232-046540a3c84e"), alt: "Rostro con láminas de pan de oro sobre la piel" },
  dunes: { src: unsplash("photo-1638732984528-f255c9714619"), alt: "Dunas de arena al atardecer" },
  shadows: { src: unsplash("photo-1789660017856-d682ebfcc1d5"), alt: "" },

  // Tienda
  pAceite: { src: unsplash("photo-1676192651219-4603accf17d7"), alt: "Frasco de aceite corporal en penumbra" },
  pSerum: { src: unsplash("photo-1638609927093-fc8ac17d3295"), alt: "Cuentagotas de sérum con sombra" },
  pCrema: { src: unsplash("photo-1759157403273-2423c0f5718b"), alt: "Tarros de crema sobre fondo arena" },
  pBruma: { src: unsplash("photo-1750433101196-604c1741a012"), alt: "Difusor de varillas con sombras de hojas" },
  pKit: { src: unsplash("photo-1650529192647-ce4eb5fb3314"), alt: "Frascos dorados de cosmética" },
  pJabon: { src: unsplash("photo-1760108232787-40ec40f9a706"), alt: "Pastilla de jabón natural" },
} satisfies Record<string, Media>;
