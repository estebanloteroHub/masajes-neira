import { media, type Media } from "./media";

/**
 * Campaña de Navidad: banner de la landing para regalar una experiencia.
 * Para retirarlo al acabar la campaña: `enabled: false`.
 * Precio y duración salen de treatments.ts (no se repiten aquí).
 */
export const christmas = {
  enabled: true,
  title: "Esta Navidad, regala una hora sin reloj.",
  intro: "Elige una de estas tres experiencias y te preparamos la tarjeta regalo.",
  /** De las tarjetas regalo diseñadas para la campaña */
  validity: "Canjeable hasta el 15 de enero.",
  picks: [
    { treatmentId: "ritual-oro", line: "Luz inmediata para las cenas de estas fiestas.", image: media.ritualOro },
    { treatmentId: "diamond-lift-pro", line: "Firmeza y un brillo de diamante.", image: media.facial },
    { treatmentId: "masaje-corporal-completo", line: "De pies a cabeza, para soltar el año.", image: media.corporalCompleto },
  ] satisfies { treatmentId: string; line: string; image: Media }[],
};
