import Link from "next/link";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { media } from "@/content/media";
import { findTreatment, signatureTreatmentId } from "@/content/treatments";
import { formatDuration, formatPrice } from "@/lib/format";

/** Tratamiento firma: un solo protagonista, enmarcado en el arco de la marca. */
export function Signature() {
  const t = findTreatment(signatureTreatmentId);
  if (!t) return null;

  return (
    <section aria-labelledby="firma-title" className="grain overflow-hidden bg-sand-100 py-24 md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="relative mx-auto w-full max-w-md md:col-span-5 md:max-w-none">
          {/* Doble arco: el filete dorado desplazado sugiere el trazo del logo */}
          <div aria-hidden="true" className="arch absolute inset-0 translate-x-3 translate-y-3 border border-gold" />
          <ParallaxImage
            src={media.signature.src}
            alt={media.signature.alt}
            sizes="(min-width: 768px) 40vw, 90vw"
            frameClassName="arch aspect-[3/4] bg-sand-200"
          />
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow">Tratamiento firma</p>
          <h2 id="firma-title" className="mt-3 text-[clamp(3.5rem,15vw,9rem)] italic leading-[0.9] tracking-[-0.035em]">
            {t.name}
          </h2>
          <p className="mt-6 max-w-md text-lg text-stone">{t.summary}</p>

          <dl className="mt-10 flex max-w-md divide-x divide-sand-300 border-y border-sand-300">
            {t.durationMin && (
              <div className="flex-1 py-4 pr-4">
                <dt className="text-sm text-stone">Duración</dt>
                <dd className="font-display text-3xl">{formatDuration(t.durationMin)}</dd>
              </div>
            )}
            <div className="flex-1 py-4 pl-4">
              <dt className="text-sm text-stone">Precio</dt>
              <dd className="font-display text-3xl tabular-nums">{formatPrice(t)}</dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/reservar/?t=${t.id}`}>Reservar este ritual</ButtonLink>
            <Link
              href="/tratamientos/"
              className="text-[0.9375rem] underline decoration-ink/25 underline-offset-[6px] hover:decoration-ink"
            >
              Ver todos los tratamientos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
