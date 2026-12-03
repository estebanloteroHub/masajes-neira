import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { media } from "@/content/media";
import { whatsappUrl } from "@/lib/whatsapp";

/** Cierre de la landing: una frase, dos acciones. */
export function Visit() {
  return (
    <section aria-labelledby="visita-title" className="relative isolate overflow-hidden bg-ink text-paper">
      <ParallaxImage
        src={media.dunes.src}
        alt=""
        sizes="100vw"
        strength={8}
        frameClassName="absolute! inset-0 -z-10"
        className="opacity-80"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(30_26_21/0.7),rgb(30_26_21/0.1))]" />

      <div className="shell flex min-h-[85svh] flex-col justify-end gap-10 pb-16 pt-40 md:min-h-[90svh] md:pb-20">
        <h2 id="visita-title" className="max-w-[11ch] text-[clamp(3.25rem,14vw,10rem)] italic leading-[0.88] tracking-[-0.035em]">
          Tu hora es tuya.
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/reservar/" variant="light">
            Reservar cita
          </ButtonLink>
          <ButtonAnchor href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="ghost-light">
            <WhatsAppIcon /> Escribir por WhatsApp
          </ButtonAnchor>
        </div>
      </div>
    </section>
  );
}
