import { media, type Media } from "./media";

export type CategoryId = "masajes" | "facial" | "corporal" | "rituales";

export type Category = {
  id: CategoryId;
  name: string;
  /** Una línea, voz de marca */
  line: string;
  image: Media;
};

export type Treatment = {
  id: string;
  category: CategoryId;
  name: string;
  durationMin: number;
  price: number;
  /** Para precios en rango (p. ej. según zona o protocolo) */
  priceTo?: number;
  sessions?: number;
  summary: string;
  includes: string[];
  image: Media;
  /** true = dato inventado para la maqueta, pendiente de confirmar */
  placeholder?: boolean;
};

export const categories: Category[] = [
  { id: "masajes", name: "Masajes", line: "Soltar lo que pesa.", image: media.masajes },
  { id: "facial", name: "Facial", line: "La piel, a la luz.", image: media.facial },
  { id: "corporal", name: "Corporal", line: "Modelar, drenar, renovar.", image: media.corporal },
  { id: "rituales", name: "Rituales", line: "Tiempo largo, sin reloj.", image: media.rituales },
];

/**
 * Precios y duraciones reales: CSV “ESTIMACIÓN ESTÉTICA - Hoja 1”.
 * Los marcados `placeholder: true` son propuesta de maqueta.
 */
export const treatments: Treatment[] = [
  // — Masajes
  {
    id: "masaje-relajante",
    category: "masajes",
    name: "Masaje relajante",
    durationMin: 35,
    price: 30,
    summary: "Ritmo lento y aceites tibios para bajar pulsaciones y soltar la tensión del día.",
    includes: ["Masaje manual de espalda, cuello y hombros", "Aceite aromático a elegir"],
    image: media.relajante,
    placeholder: true,
  },
  {
    id: "masaje-descontracturante",
    category: "masajes",
    name: "Masaje descontracturante",
    durationMin: 45,
    price: 35,
    summary: "Presión profunda sobre nudos y contracturas, con aceite de hierbas que calienta el músculo.",
    includes: ["Masaje manual focalizado", "Aceite especial de hierbas"],
    image: media.descontracturante,
  },
  {
    id: "masaje-corporal-completo",
    category: "masajes",
    name: "Masaje corporal completo",
    durationMin: 55,
    price: 40,
    summary: "Cuerpo entero de pies a cabeza, terminando con presoterapia para piernas ligeras.",
    includes: ["Masaje de cuerpo entero", "Presoterapia", "Aceites variados"],
    image: media.corporalCompleto,
  },

  // — Facial
  {
    id: "limpieza-facial",
    category: "facial",
    name: "Limpieza facial",
    durationMin: 45,
    price: 30,
    summary: "Limpieza, exfoliación, tónico, hidratación y mascarilla. La base de una piel que respira.",
    includes: ["Vapor ozono", "Limpiador y exfoliante", "Mascarilla y crema hidratante"],
    image: media.limpiezaBasica,
  },
  {
    id: "limpieza-facial-profunda",
    category: "facial",
    name: "Limpieza facial profunda",
    durationMin: 60,
    price: 45,
    summary: "Todo lo de la limpieza esencial, más extracción de impurezas y peeling mecánico.",
    includes: ["Vapor ozono y paleta galvánica", "Extracción de puntos negros", "Peeling mecánico", "Mascarilla"],
    image: media.limpiezaProfunda,
  },
  {
    id: "ritual-oro",
    category: "facial",
    name: "Ritual oro",
    durationMin: 60,
    price: 55,
    summary: "Mascarilla de oro, masaje facial y sérum iluminador. Para días en los que quieres brillar.",
    includes: ["Limpieza e hidratación", "Mascarilla dorada", "Masaje facial lifting"],
    image: media.ritualOro,
    placeholder: true,
  },

  // — Corporal
  {
    id: "drenaje-parcial",
    category: "corporal",
    name: "Drenaje por zonas",
    durationMin: 30,
    price: 30,
    summary: "Drenaje manual de una zona concreta del cuerpo con aceite anticelulítico.",
    includes: ["Drenaje manual", "Aceite anticelulítico"],
    image: media.drenaje,
  },
  {
    id: "drenaje-completo",
    category: "corporal",
    name: "Drenaje completo",
    durationMin: 45,
    price: 45,
    summary: "Maderoterapia, masaje reductor y presoterapia en una misma sesión.",
    includes: ["Maderoterapia", "Masaje reductor", "Presoterapia"],
    image: media.maderoterapia,
  },
  {
    id: "vendas-arosha",
    category: "corporal",
    name: "Vendas Arosha",
    durationMin: 60,
    price: 55,
    priceTo: 85,
    sessions: 4,
    summary: "Exfoliación, peeling y vendado con activos. Protocolo de cuatro sesiones según tu objetivo.",
    includes: ["Exfoliante", "Vendas y ampollas", "Set personalizado"],
    image: media.vendas,
  },
  {
    id: "envolturas",
    category: "corporal",
    name: "Envolturas",
    durationMin: 45,
    price: 35,
    summary: "Reafirmante, reductora o drenante: elegimos la envoltura que tu piel necesita.",
    includes: ["Diagnóstico rápido", "Envoltura corporal"],
    image: media.envolturas,
  },
  {
    id: "peeling-corporal",
    category: "corporal",
    name: "Peeling corporal",
    durationMin: 45,
    price: 40,
    summary: "Exfoliación y peeling para renovar la piel. Ideal después del verano.",
    includes: ["Exfoliante corporal", "Peeling con viales"],
    image: media.peeling,
  },

  // — Rituales
  {
    id: "ritual-neira",
    category: "rituales",
    name: "Ritual Neira",
    durationMin: 90,
    price: 75,
    summary: "Masaje de cuerpo entero y facial en una sola visita. Noventa minutos para ti.",
    includes: ["Masaje relajante completo", "Limpieza facial", "Infusión al terminar"],
    image: media.ritualNeira,
    placeholder: true,
  },
  {
    id: "piedras-calientes",
    category: "rituales",
    name: "Piedras calientes",
    durationMin: 60,
    price: 50,
    summary: "Piedras volcánicas templadas que relajan en profundidad mientras las manos trabajan.",
    includes: ["Piedras volcánicas", "Masaje con aceite caliente"],
    image: media.piedras,
    placeholder: true,
  },
];

export const signatureTreatmentId = "ritual-oro";

export function treatmentsBy(category: CategoryId) {
  return treatments.filter((t) => t.category === category);
}

export function findTreatment(id: string | null | undefined) {
  return treatments.find((t) => t.id === id);
}

export function minPrice(category: CategoryId) {
  return Math.min(...treatmentsBy(category).map((t) => t.price));
}
