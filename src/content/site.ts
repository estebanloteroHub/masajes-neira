/**
 * Datos del negocio. ⚠️ Provisionales: ver docs/contenido.md antes de publicar.
 */
export const site = {
  name: "Neira",
  descriptor: "Masajes y estética",
  city: "Valladolid",
  url: "https://estebanloterohub.github.io/masajes-neira",
  description:
    "Masajes, tratamientos faciales y corporales en Valladolid. Reserva tu cita en dos pasos.",
  /** Provisional */
  address: "Dirección por confirmar, Valladolid",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Valladolid",
  /** Teléfono de reservas de las tarjetas regalo. WhatsApp: confirmar que es el mismo número. */
  whatsapp: "34654051964",
  phoneLabel: "654 051 964",
  whatsappDefaultMessage: "Hola, me gustaría reservar una cita en Neira.",
  instagram: "https://www.instagram.com/",
  hours: [
    { days: "Lunes a viernes", time: "10:00 – 20:00" },
    { days: "Sábados", time: "10:00 – 14:00" },
  ],
} as const;

export const mainNav = [
  { href: "/tratamientos/", label: "Tratamientos" },
  { href: "/tienda/", label: "Tienda" },
  { href: "/reservar/", label: "Reservar" },
] as const;
