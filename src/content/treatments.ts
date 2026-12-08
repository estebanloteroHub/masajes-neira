import { media, type Media } from "./media";

/**
 * Carta de tratamientos.
 *
 * Fuentes oficiales:
 * - Rituales faciales: hoja «Carta de tratamientos faciales y precios» (Claude Sheets), exportada por
 *   Carol en `material/precios/precios-faciales-2026-12.csv` y su PDF para clientas (diciembre 2026).
 *   Precios con IVA incluido. Los bonos ya llevan el 15 % de descuento de la hoja.
 * - Masajes y corporal: CSV «ESTIMACIÓN ESTÉTICA - Hoja 1».
 * Lo marcado `placeholder: true` es propuesta de maqueta, pendiente de confirmar.
 */

export type CategoryId = "masajes" | "facial" | "corporal";

export type Group = {
  id: string;
  name: string;
  /** Una línea que explica el grupo */
  line: string;
  image: Media;
};

export type Category = {
  id: CategoryId;
  name: string;
  /** Una línea, voz de marca */
  line: string;
  image: Media;
  /** Subsecciones de la carta (solo si la categoría es larga) */
  groups?: Group[];
};

export type PriceOption = {
  label: string;
  price: number;
  /** true = suplemento (“+15 €”); false = precio final */
  add?: boolean;
};

export type Treatment = {
  id: string;
  /** true = pendiente de que Carol lo confirme: no se muestra en la web */
  pending?: boolean;
  category: CategoryId;
  group?: string;
  name: string;
  durationMin?: number;
  /** Texto corto bajo el nombre cuando no hay duración (o además de ella) */
  detail?: string;
  price: number;
  /** Para precios en rango (p. ej. según zona o protocolo) */
  priceTo?: number;
  /** Precio por separado, para mostrar el ahorro de un programa */
  priceBefore?: number;
  sessions?: number;
  summary: string;
  /** Tipo de piel o para quién es */
  forWhom?: string;
  includes?: string[];
  frequency?: string;
  /** Bono de varias sesiones con descuento */
  pack?: { sessions: number; price: number };
  /** Variantes de precio: con Meso Skin Dual, con Dermapen, como extra… */
  options?: PriceOption[];
  /** Aviso para la clienta (cuidados, contraindicaciones) */
  note?: string;
  /** Si falta, se usa la del grupo o la de la categoría */
  image?: Media;
  /** true = dato inventado para la maqueta, pendiente de confirmar */
  placeholder?: boolean;
};

/**
 * El centro aún no tiene Meso Skin Dual (material/textos/pendiente.md). Mientras sea `false` no se
 * muestran sus precios, bonos ni el extra. Al cambiarlo a `true` vuelve todo, sin tocar nada más.
 */
export const MESO_SKIN_DUAL = false;
const conMeso = <T,>(item: T): T[] => (MESO_SKIN_DUAL ? [item] : []);

export const categories: Category[] = [
  { id: "masajes", name: "Masajes", line: "Soltar lo que pesa.", image: media.masajes },
  {
    id: "facial",
    name: "Rituales faciales",
    line: "La piel, a la luz.",
    image: media.facial,
    groups: [
      { id: "rituales", name: "Rituales", line: "Un protocolo completo para cada objetivo.", image: media.facial },
      { id: "limpiezas", name: "Limpiezas", line: "La base de una piel que respira.", image: media.limpiezaProfunda },
      {
        id: "cocteles",
        name: "Cócteles",
        line: MESO_SKIN_DUAL
          ? "Activos concentrados: sin agujas con Meso Skin Dual o en profundidad con Dermapen."
          : "Activos concentrados que llegan en profundidad con Dermapen.",
        image: media.cocteles,
      },
      { id: "peelings", name: "Peelings", line: "De más suave a más intenso. Mejor en otoño e invierno.", image: media.peelings },
      { id: "programas", name: "Programas", line: "Varias sesiones, cada 15 días, con precio cerrado.", image: media.facial },
    ],
  },
  { id: "corporal", name: "Corporal", line: "Modelar, drenar, renovar.", image: media.corporal },
];

// Cada cóctel incluye limpieza, exfoliación, cóctel, mascarilla de gel y crema (PDF, pág. 4).
const coctelIncludes = (activos: string) => [
  "Limpieza y exfoliación",
  `Cóctel: ${activos}`,
  "Mascarilla de gel Naturnua",
  "Crema de cierre",
];
const MESO = "Con Meso Skin Dual (sin agujas)";
const DERMAPEN = "Con Dermapen";
const PEELING_EXTRA: PriceOption = { label: "Como extra en una limpieza o un ritual", price: 15, add: true };
// Packs de peeling (dic. 2026): suelta 55 €, bono de 4 a 50 €/sesión; Dermapen +20 € y Meso +12 € por sesión.
const PEELING_PACK = { sessions: 4, price: 200 };
const PEELING_PACK_OPTIONS: PriceOption[] = [
  { label: "Bono 4 sesiones con Dermapen", price: 220 },
  ...conMeso({ label: "Bono 4 sesiones con Meso Skin Dual", price: 212 }),
];
const PEELING_NOTE = "La primera prueba de Dermapen es gratis, otro día que el peeling.";

const allTreatments: Treatment[] = [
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

  // — Rituales faciales · Rituales
  {
    id: "diamond-lift-pro",
    category: "facial",
    group: "rituales",
    name: "Diamond Lift Pro",
    durationMin: 60,
    price: 59,
    summary: "Firmeza, efecto lifting y luz. Péptido con polvo de diamante que activa las proteínas antiedad de la piel.",
    forWhom: "Piel madura, cansada o con flacidez. Vale para todas.",
    includes: ["Cóctel Diamond con polvo de diamante", "Masaje con guante lifting", "Crema de cierre Age Killing o Exoskin"],
    frequency: "Cada 10–15 días",
    pack: { sessions: 6, price: 299 },
    options: [
      ...conMeso({ label: MESO, price: 71 }),
      { label: DERMAPEN, price: 79 },
    ],
    image: media.diamond,
  },
  {
    id: "ritual-oro",
    category: "facial",
    group: "rituales",
    name: "Ritual de Oro",
    durationMin: 60,
    price: 55,
    summary: "Luz inmediata y efecto flash: piel más tersa y luminosa. Ideal antes de una boda o un evento.",
    forWhom: "Piel apagada, madura o deshidratada.",
    includes: ["Masaje con guante lifting", "Crema Aurum para cerrar"],
    frequency: "Cada 15 días, o una sesión 2–3 días antes del evento",
    pack: { sessions: 4, price: 184 },
    options: [...conMeso({ label: MESO, price: 67 })],
    image: media.ritualOro,
  },
  {
    id: "reset-skin",
    category: "facial",
    group: "rituales",
    name: "Reset Skin",
    durationMin: 60,
    price: 59,
    summary: "Regeneración antiedad extrema: mejora la textura, las arrugas finas, las marcas y la luz.",
    forWhom: "Piel madura, apagada, con marcas o textura irregular. No en piel muy sensible ni con acné inflamado.",
    includes: [
      "Cóctel Reset Skin con Clarivine y Cica PDRN",
      "Peeling Micro Spicule: efecto microagujas sin agujas",
      "Crema Reset Skin para cerrar",
    ],
    frequency: "Cada 15–21 días",
    pack: { sessions: 4, price: 199 },
    options: [...conMeso({ label: MESO, price: 71 })],
    note: "Un hormigueo leve de 1–2 días es normal. 24 h sin maquillaje ni sol y SPF 50 a diario.",
  },
  {
    id: "plasma-skin-egf",
    category: "facial",
    group: "rituales",
    name: "Plasma Skin EGF",
    durationMin: 60,
    price: 59,
    summary: "Regenera y repara con factor de crecimiento (EGF): marcas, cicatrices de acné, arrugas finas y daño solar.",
    forWhom: "Todas las pieles, salvo con acné activo.",
    includes: ["Sérum Plasma Skin EGF", "Masaje con guante lifting", "Crema Dragon's Blood o Resilience para cerrar"],
    frequency: "Cada 15–21 días",
    pack: { sessions: 6, price: 299 },
    options: [
      ...conMeso({ label: MESO, price: 71 }),
      { label: DERMAPEN, price: 79 },
    ],
  },
  {
    id: "neck-lift",
    category: "facial",
    group: "rituales",
    name: "Neck Lift",
    durationMin: 50,
    price: 55,
    summary: "Cuello, escote y papada: flacidez, anillos de Venus y líneas.",
    forWhom: "Todas las pieles, sobre todo a partir de los 35–40 años.",
    includes: [
      "Cóctel doble mentón (Glycolift, Algisium, Syn Hycan)",
      "Velos Neck-Lift",
      "Peeling de ácido succínico",
      "Masaje con guante lifting",
    ],
    frequency: "Cada 15 días",
    pack: { sessions: 6, price: 279 },
    options: [
      ...conMeso({ label: MESO, price: 67 }),
      { label: DERMAPEN, price: 75 },
    ],
  },
  {
    id: "eye-lift",
    category: "facial",
    group: "rituales",
    name: "Eye Lift",
    durationMin: 30,
    price: 35,
    summary: "La mirada: eleva el párpado y reduce bolsas, ojeras y patas de gallo.",
    forWhom: "Todas las pieles, también las sensibles.",
    includes: ["Eye Lift Cocktail (Beautifeye, Matrixyl, cafeína)", "Velo ocular de algas", "Alginato de contorno de ojos"],
    frequency: "Cada 7–10 días",
    pack: { sessions: 6, price: 174 },
    options: [
      ...conMeso({ label: MESO, price: 47 }),
      { label: "Como añadido a otro ritual", price: 20, add: true },
    ],
  },
  {
    id: "alginato-antiedad",
    pending: true,
    category: "facial",
    group: "rituales",
    name: "Alginato Antiedad",
    durationMin: 45,
    price: 39,
    summary: "Mascarilla peel-off de algas: tensa, hidrata y suaviza arrugas finas. Ritual exprés.",
    forWhom: "Piel madura o con falta de firmeza.",
    frequency: "Cada 7–15 días",
    pack: { sessions: 4, price: 129 },
    options: [...conMeso({ label: MESO, price: 51 })],
  },
  {
    id: "alginato-vitaminas",
    category: "facial",
    group: "rituales",
    name: "Alginato Explosión de Vitaminas",
    durationMin: 45,
    price: 39,
    summary: "Chute de vitaminas: devuelve luz y energía a pieles apagadas, secas o castigadas.",
    forWhom: "Piel apagada, seca, fumadora o cansada.",
    frequency: "Cada 7–15 días",
    pack: { sessions: 4, price: 129 },
    options: [...conMeso({ label: MESO, price: 51 })],
  },
  {
    id: "alginato-aclarante",
    pending: true,
    category: "facial",
    group: "rituales",
    name: "Alginato Aclarante",
    durationMin: 45,
    price: 42,
    summary: "Unifica el tono y atenúa las manchas.",
    forWhom: "Piel con manchas o tono desigual.",
    frequency: "Cada 15 días",
    pack: { sessions: 6, price: 209 },
    options: [...conMeso({ label: MESO, price: 54 })],
    note: "Mejor en otoño e invierno. SPF 50 a diario.",
  },
  {
    id: "alginato-refrescante",
    category: "facial",
    group: "rituales",
    name: "Alginato Refrescante",
    durationMin: 45,
    price: 39,
    summary: "Peel-off de algas con silicio y mentol: calma, refresca y desinflama.",
    forWhom: "Piel sensible, con rojeces o después de un tratamiento intenso.",
    frequency: "Cada 7–15 días",
    pack: { sessions: 4, price: 129 },
    options: [...conMeso({ label: MESO, price: 51 })],
  },

  // — Rituales faciales · Limpiezas
  {
    id: "limpieza-esencial",
    category: "facial",
    group: "limpiezas",
    name: "Limpieza esencial",
    durationMin: 60,
    price: 35,
    summary: "Limpieza, exfoliación, extracción, mascarilla y crema según tu piel. El mantenimiento mensual.",
    forWhom: "Todas las pieles.",
    includes: [
      "Leche limpiadora y tónico Utsukusy",
      "Exfoliante de perla Naturnua",
      "Extracción",
      "Mascarilla Naturnua y crema según tu piel",
    ],
    frequency: "Cada 4 semanas",
    pack: { sessions: 4, price: 114 },
    image: media.limpiezaBasica,
  },
  {
    id: "limpieza-profunda",
    category: "facial",
    group: "limpiezas",
    name: "Limpieza profunda depurativa",
    durationMin: 75,
    price: 45,
    summary: "Doble limpieza y extracción a fondo para poros dilatados y puntos negros.",
    forWhom: "Piel grasa o mixta, con poros dilatados o puntos negros.",
    includes: [
      "Doble limpieza Bijin: limpiadora y depuradora",
      "Exfoliante de perla",
      "Extracción a fondo",
      "Mascarilla Naturnua y velo imperfecciones-lifting",
    ],
    frequency: "Cada 3–4 semanas",
    pack: { sessions: 4, price: 149 },
  },
  {
    id: "limpieza-sensible",
    category: "facial",
    group: "limpiezas",
    name: "Limpieza piel sensible o con cuperosis",
    durationMin: 50,
    price: 39,
    summary: "Limpieza suave, sin frotar, para pieles que se enrojecen con facilidad.",
    forWhom: "Piel sensible, con rojeces o cuperosis.",
    includes: [
      "Crema limpiadora Bijin",
      "Peeling enzimático de papaya",
      "Extracción muy suave",
      "Mascarilla de ácido hialurónico y Sensitive Cream",
    ],
    frequency: "Cada 4 semanas",
    pack: { sessions: 4, price: 129 },
  },
  {
    id: "limpieza-premium",
    category: "facial",
    group: "limpiezas",
    name: "Limpieza premium",
    durationMin: 90,
    price: 55,
    summary: "Limpieza y tratamiento en una sola cita.",
    forWhom: "Quien quiere salir con la piel limpia y tratada.",
    includes: [
      "Limpieza esencial completa",
      "Mascarilla de alginato: antiedad, vitaminas o aclarante",
      "Velo Utsukusy",
      "Masaje con guantes",
    ],
    frequency: "Cada 4 semanas",
    pack: { sessions: 4, price: 184 },
  },

  // — Rituales faciales · Cócteles. Se aplican siempre con Dermapen o con Meso Skin Dual: se muestra el
  //   precio final con Dermapen. El bono de la hoja se calcula con Meso, así que solo sale si hay Meso.
  {
    id: "coctel-vitaminas",
    category: "facial",
    group: "cocteles",
    name: "Vitaminas",
    detail: "Con Dermapen",
    price: 62,
    summary: "Luz, efecto antioxidante y tono más uniforme.",
    forWhom: "Piel apagada, cansada o fumadora.",
    includes: coctelIncludes("3 % vitamina C y 2 % niacinamida"),
    frequency: "Cada 15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 4, price: 179 } : undefined,
    options: [...conMeso({ label: MESO, price: 54 })],
  },
  {
    id: "coctel-bb-glow",
    category: "facial",
    group: "cocteles",
    name: "Meso BB Glow",
    detail: "Con Dermapen, cabezal nano",
    price: 65,
    summary: "Efecto buena cara: unifica el tono y da luz con un toque de color.",
    forWhom: "Tono apagado o desigual. Antes de vacaciones o de un evento.",
    includes: coctelIncludes("sérum con color"),
    frequency: "Cada 7–15 días",
    pack: MESO_SKIN_DUAL ? { sessions: 4, price: 189 } : undefined,
    options: [...conMeso({ label: MESO, price: 57 })],
    note: "24 h sin lavar con agua ni maquillar, para que el color se fije.",
  },
  {
    id: "coctel-d-skin",
    category: "facial",
    group: "cocteles",
    name: "D-Skin",
    detail: "Con Dermapen",
    price: 62,
    summary: "Ayuda a la piel a recuperar su propia vitamina D y mejora tono y textura.",
    forWhom: "Piel apagada en invierno, con poco sol o trabajo en interior.",
    includes: coctelIncludes("fructooligosacáridos, glicoproteínas y bioflavonoides"),
    frequency: "Cada 15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 4, price: 179 } : undefined,
    options: [...conMeso({ label: MESO, price: 54 })],
  },
  {
    id: "coctel-reafirmante",
    category: "facial",
    group: "cocteles",
    name: "Reafirmante",
    detail: "Con Dermapen",
    price: 65,
    summary: "Firmeza para la piel con flacidez.",
    forWhom: "Piel madura o con flacidez.",
    includes: coctelIncludes("células madre de manzana y de argán"),
    frequency: "Cada 15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 6, price: 289 } : undefined,
    options: [...conMeso({ label: MESO, price: 57 })],
  },
  {
    id: "coctel-proteoglycans",
    category: "facial",
    group: "cocteles",
    name: "Proteoglycans",
    detail: "Con Dermapen",
    price: 65,
    summary: "Hidratación profunda, firmeza y efecto antiglicación. Antioxidante y muy buena preventiva.",
    forWhom: "Piel madura, seca, deshidratada o fotoenvejecida.",
    includes: coctelIncludes("proteoglicanos"),
    frequency: "Cada 7–15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 5, price: 239 } : undefined,
    options: [...conMeso({ label: MESO, price: 57 })],
  },
  {
    id: "coctel-tranex-white",
    category: "facial",
    group: "cocteles",
    name: "Tranex White",
    detail: "Con Dermapen",
    price: 69,
    summary: "Para manchas, melasma y tono desigual.",
    forWhom: "Piel con manchas o melasma.",
    includes: coctelIncludes("5 % ácido tranexámico y 5 % niacinamida"),
    frequency: "Cada 15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 6, price: 309 } : undefined,
    options: [...conMeso({ label: MESO, price: 61 })],
    note: "Mejor en otoño e invierno. SPF 50 a diario, imprescindible.",
  },
  {
    id: "coctel-despigmentante",
    category: "facial",
    group: "cocteles",
    name: "Despigmentante",
    detail: "Con Dermapen",
    price: 69,
    summary: "Aclara las manchas y unifica el tono.",
    forWhom: "Manchas de sol, léntigos o tono desigual.",
    includes: coctelIncludes("4 % Melavoid y 5 % niacinamida"),
    frequency: "Cada 15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 6, price: 309 } : undefined,
    options: [...conMeso({ label: MESO, price: 61 })],
    note: "SPF 50 a diario.",
  },
  {
    id: "coctel-c-retinal",
    category: "facial",
    group: "cocteles",
    name: "C-Retinal",
    detail: "Con Dermapen, cabezal nano",
    price: 69,
    summary: "Antifotoenvejecimiento: arrugas, manchas de sol y textura.",
    forWhom: "Piel fotoenvejecida.",
    includes: coctelIncludes("retinal y vitamina C"),
    frequency: "Cada 15–21 días",
    pack: MESO_SKIN_DUAL ? { sessions: 5, price: 254 } : undefined,
    options: [...conMeso({ label: MESO, price: 61 })],
    note: "Solo en otoño e invierno. No en embarazo ni lactancia.",
  },
  {
    id: "coctel-exoskin",
    category: "facial",
    group: "cocteles",
    name: "Exoskin",
    detail: "Con Dermapen, cabezal nano",
    price: 72,
    summary: "Antiedad intensivo: firmeza, arrugas, textura y manchas.",
    forWhom: "Piel madura.",
    includes: coctelIncludes("exosomas y retinal"),
    frequency: "Cada 15–21 días",
    pack: MESO_SKIN_DUAL ? { sessions: 5, price: 269 } : undefined,
    options: [...conMeso({ label: MESO, price: 64 })],
    note: "No en embarazo ni lactancia.",
  },
  {
    id: "coctel-placent5",
    category: "facial",
    group: "cocteles",
    name: "Placent.5",
    detail: "Con Dermapen",
    price: 75,
    summary: "Regeneración máxima: marcas recientes de acné, cicatrices y piel dañada o envejecida.",
    forWhom: "Todas las pieles, también las sensibles.",
    includes: coctelIncludes("5 factores de crecimiento de origen vegetal"),
    frequency: "Cada 15 días (con Dermapen, cada 3–4 semanas)",
    pack: MESO_SKIN_DUAL ? { sessions: 5, price: 279 } : undefined,
    options: [...conMeso({ label: MESO, price: 67 })],
  },

  // — Rituales faciales · Peelings (de más suave a más intenso)
  {
    id: "peeling-lactico",
    category: "facial",
    group: "peelings",
    name: "Ácido láctico",
    detail: "El más suave",
    price: 55,
    summary: "Líneas finas y de expresión, con efecto flash.",
    forWhom: "Pieles sensibles y primeras veces.",
    frequency: "Cada 15 días",
    pack: PEELING_PACK,
    options: [...PEELING_PACK_OPTIONS, PEELING_EXTRA],
    note: PEELING_NOTE,
    image: media.peelingLactico,
  },
  {
    id: "peeling-succinico",
    category: "facial",
    group: "peelings",
    name: "Ácido succínico 5 %",
    detail: "Calmante",
    price: 55,
    summary: "Antiinflamatorio: calma las pieles reactivas y reduce las rojeces.",
    forWhom: "Pieles sensibles, reactivas o con rojeces.",
    frequency: "Cada 15 días",
    pack: PEELING_PACK,
    options: [...PEELING_PACK_OPTIONS, PEELING_EXTRA],
    note: PEELING_NOTE,
    image: media.peelingSuccinico,
  },
  {
    id: "peeling-mandelico",
    category: "facial",
    group: "peelings",
    name: "Ácido mandélico",
    detail: "Grasa y acné",
    price: 55,
    summary: "Piel grasa, poro dilatado, manchas de sol, acné y marcas.",
    forWhom: "Piel grasa, acneica o con manchas. Bien tolerado también en pieles oscuras.",
    frequency: "Cada 15 días",
    pack: PEELING_PACK,
    options: [...PEELING_PACK_OPTIONS, PEELING_EXTRA],
    note: PEELING_NOTE,
    image: media.peelingMandelico,
  },
  {
    id: "peeling-glicoferulico",
    category: "facial",
    group: "peelings",
    name: "Glico-Ferulic",
    detail: "Antiedad con luz",
    price: 55,
    summary: "Estimula colágeno y elastina y quita el exceso de grasa.",
    forWhom: "Piel mixta, grasa o madura con poros.",
    frequency: "Cada 15 días",
    pack: PEELING_PACK,
    options: [...PEELING_PACK_OPTIONS, PEELING_EXTRA],
    note: PEELING_NOTE,
    image: media.peelingGlicoFerulic,
  },
  {
    id: "peeling-tranexamico",
    category: "facial",
    group: "peelings",
    name: "Ácido tranexámico",
    detail: "Manchas",
    price: 55,
    summary: "Manchas oscuras persistentes, marcas de acné, tono desigual y piel apagada.",
    forWhom: "Piel con manchas o melasma.",
    frequency: "Cada 15 días",
    pack: PEELING_PACK,
    options: PEELING_PACK_OPTIONS,
    note: `SPF 50 a diario, imprescindible. ${PEELING_NOTE}`,
    image: media.peelingTranexamico,
  },
  {
    id: "peeling-piruvico",
    category: "facial",
    group: "peelings",
    name: "Ácido pirúvico 20 %",
    detail: "Flacidez y arrugas",
    price: 55,
    summary: "Para la piel átona, con flacidez o arrugas: rejuvenece.",
    forWhom: "Piel madura o apagada, no sensible.",
    frequency: "Cada 15–21 días",
    pack: PEELING_PACK,
    options: PEELING_PACK_OPTIONS,
    note: `Pica más que los anteriores. ${PEELING_NOTE}`,
    image: media.peelingPiruvico,
  },
  {
    id: "peeling-triacidos",
    category: "facial",
    group: "peelings",
    name: "Triácidos Derma Peel Pro",
    detail: "El más intenso",
    price: 55,
    summary: "Arrugas profundas y manchas oscuras, con valoración previa.",
    forWhom: "A partir de 25 años, piel no sensible.",
    frequency: "Cada 21–30 días",
    pack: PEELING_PACK,
    options: [...conMeso({ label: "Bono 4 sesiones con Meso Skin Dual", price: 212 })],
    note: "Sin Dermapen durante el ciclo. No en embarazo. Puede descamar unos días. SPF 50 imprescindible.",
    image: media.peelingTriacidos,
  },

  // — Rituales faciales · Programas (sesiones alternas cada 15 días)
  {
    id: "programa-antimanchas",
    category: "facial",
    group: "programas",
    name: "Antimanchas",
    sessions: 6,
    price: 314,
    priceBefore: 372,
    summary: "Peelings y cócteles alternos para aclarar manchas, melasma y marcas de acné.",
    forWhom: "Manchas, melasma o marcas de acné. Mejor en otoño e invierno.",
    includes: ["3 peelings de ácido tranexámico", "3 cócteles Tranex White con Dermapen"],
    frequency: "Una sesión cada 15 días",
  },
  {
    id: "programa-antiacne",
    category: "facial",
    group: "programas",
    name: "Antiacné y poros",
    sessions: 6,
    price: 259,
    priceBefore: 310,
    summary: "Peelings y limpiezas alternos para piel grasa, poros y granitos.",
    forWhom: "Piel grasa, con poros o granitos.",
    includes: ["4 peelings de ácido mandélico", "2 limpiezas profundas depurativas"],
    frequency: "Una sesión cada 15 días",
  },
  {
    id: "programa-antiedad",
    category: "facial",
    group: "programas",
    name: "Antiedad intensivo",
    sessions: 6,
    price: 359,
    priceBefore: 426,
    summary: "Peeling y Diamond Lift Pro con Dermapen para tratar flacidez y arrugas.",
    forWhom: "Flacidez y arrugas. Mejor en otoño e invierno.",
    includes: ["2 peelings de ácido pirúvico", "4 Diamond Lift Pro con Dermapen"],
    frequency: "Una sesión cada 15 días",
  },
  {
    id: "programa-piel-sensible",
    category: "facial",
    group: "programas",
    name: "Piel sensible y rojeces",
    sessions: 6,
    price: 249,
    priceBefore: 298,
    summary: "Peelings calmantes y alginatos para una piel que deja de reaccionar.",
    forWhom: "Rojeces, cuperosis leve o piel reactiva.",
    includes: ["4 peelings de ácido succínico", "2 Alginatos Refrescantes"],
    frequency: "Una sesión cada 15 días",
  },
  {
    id: "programa-evento",
    category: "facial",
    group: "programas",
    name: "Luz para un evento",
    sessions: 2,
    price: 89,
    priceBefore: 110,
    summary: "Peeling flash y Ritual de Oro unos días antes de la fecha.",
    forWhom: "Bodas, comuniones, cenas y fiestas.",
    includes: ["1 peeling de ácido láctico", "1 Ritual de Oro, unos días antes del evento"],
  },
  {
    id: "programa-regeneracion",
    category: "facial",
    group: "programas",
    name: "Regeneración total",
    sessions: 4,
    price: 224,
    priceBefore: 268,
    summary: "Reset Skin y Placent.5 alternos para reparar la piel después del verano.",
    forWhom: "Piel madura, apagada o con marcas.",
    includes: ["2 Reset Skin", "2 cócteles Placent.5 con Dermapen"],
    frequency: "Una sesión cada 15 días",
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
];

/** Lo que se muestra: todo menos lo pendiente de confirmar. */
export const treatments = allTreatments.filter((t) => !t.pending);

/** Extras para sumar a cualquier ritual facial (PDF, pág. 11, y CSV de diciembre 2026). */
export const facialExtras: { name: string; line: string; price: number }[] = [
  { name: "Dermapen", line: "Microagujas con luz LED: los activos entran más hondo y estimulan colágeno.", price: 20 },
  ...conMeso({ name: "Meso Skin Dual", line: "Mesoterapia sin agujas: los activos entran sin dolor ni rojeces.", price: 12 }),
  { name: "Eye Lift", line: "Tratamiento de mirada al final de cualquier ritual.", price: 20 },
  { name: "Radiofrecuencia facial", line: "Reafirma y tensa sin agujas. No el mismo día que Dermapen o peeling.", price: 15 },
  { name: "Peeling suave", line: "Láctico, succínico, mandélico o Glico-Ferulic, en tu limpieza o ritual.", price: 15 },
  { name: "Guante lifting", line: "Microcorriente que tonifica y da efecto lifting. No con Dermapen.", price: 10 },
  { name: "Velo Utsukusy", line: "Para cerrar: hidratante, lifting, ácido hialurónico o antiarrugas.", price: 10 },
  { name: "Mascarilla de alginato", line: "Antiedad, vitaminas o aclarante como último paso.", price: 10 },
  { name: "Ampolla Lifting Cocktail", line: "Efecto flash antes de un evento.", price: 6 },
  { name: "Contorno de ojos", line: "Alissi Brontë: hidrata y descongestiona la mirada.", price: 6 },
  { name: "Ampolla DMAE 3 %", line: "Efecto tensor para la flacidez.", price: 5 },
];

export const signatureTreatmentId = "ritual-oro";

export function treatmentsBy(category: CategoryId, group?: string) {
  return treatments.filter((t) => t.category === category && (group === undefined || t.group === group));
}

export function findTreatment(id: string | null | undefined) {
  return treatments.find((t) => t.id === id);
}

export function findCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}

/** Imagen del tratamiento, o la de su grupo, o la de su categoría. */
export function treatmentImage(t: Treatment): Media {
  if (t.image) return t.image;
  const cat = findCategory(t.category);
  return cat.groups?.find((g) => g.id === t.group)?.image ?? cat.image;
}

/** Prefijo por grupo; `lower` pasa a minúscula la inicial (no en nombres de producto como “D-Skin”). */
const GROUP_PREFIX: Record<string, { prefix: string; lower: boolean }> = {
  cocteles: { prefix: "Cóctel", lower: false },
  peelings: { prefix: "Peeling", lower: true },
  programas: { prefix: "Programa", lower: true },
};

/** Nombre completo fuera de la carta (reserva, WhatsApp): “Cóctel D-Skin”, “Peeling ácido láctico”… */
export function fullName(t: Treatment) {
  const g = t.group ? GROUP_PREFIX[t.group] : undefined;
  if (!g) return t.name;
  const name = g.lower ? `${t.name.charAt(0).toLowerCase()}${t.name.slice(1)}` : t.name;
  return `${g.prefix} ${name}`;
}

export function minPrice(category: CategoryId) {
  return Math.min(...treatmentsBy(category).map((t) => t.price));
}
