import { site } from "@/content/site";

/** Enlace wa.me con el mensaje ya escrito. Nunca incluir datos sensibles en la URL. */
export function whatsappUrl(message: string = site.whatsappDefaultMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
