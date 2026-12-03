"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/components/motion/gsap";
import { ButtonAnchor } from "@/components/ui/Button";
import { christmas } from "@/content/christmas";
import { findTreatment, fullName } from "@/content/treatments";
import { formatDuration, formatPrice } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

/** Largo de cada hilo (móvil / escritorio): cuelgan a distinta altura, como adornos. */
const THREADS = ["h-12 md:h-20", "h-24 md:h-40", "h-16 md:h-28"];
/** Desde dónde se balancea cada adorno al aparecer, en grados. */
const SWING = [-7, 5, -4];

/**
 * Banner de Navidad. Las tres experiencias regalo son los “portales” circulares del logo
 * colgando de hilos dorados. Única secuencia: bajan los hilos, se dibujan los anillos
 * y los adornos se balancean hasta quedarse quietos.
 */
export function ChristmasGift() {
  const root = useRef<HTMLElement>(null);
  const picks = christmas.picks
    .map((p) => ({ ...p, treatment: findTreatment(p.treatmentId) }))
    .filter((p) => p.treatment);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-ornaments]", start: "top 75%", once: true },
        });
        tl.from("[data-thread]", { scaleY: 0, duration: 1.2, stagger: 0.12, ease: "expo.out" })
          .from(
            "[data-ornament]",
            {
              rotate: (i: number) => SWING[i] ?? 0,
              duration: 2.4,
              stagger: 0.12,
              ease: "elastic.out(1, 0.3)",
            },
            0,
          )
          .fromTo(
            "[data-ring]",
            { strokeDasharray: "0 100" },
            { strokeDasharray: "91 9", duration: 1.8, stagger: 0.12, ease: "power2.inOut" },
            0.2,
          )
          .from("[data-ornament-img]", { scale: 1.3, autoAlpha: 0, duration: 1.4, stagger: 0.12 }, 0.35)
          .from("[data-ornament-text]", { autoAlpha: 0, y: 12, duration: 1, stagger: 0.12 }, 0.7);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="regalos"
      aria-labelledby="regalos-title"
      className="grain relative overflow-hidden bg-pine text-paper"
    >
      <div className="shell grid gap-12 pb-20 pt-20 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-0">
        <header className="md:col-span-4 md:pt-28">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 text-gold-light">
            <path
              fill="currentColor"
              d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z"
            />
          </svg>
          <h2
            id="regalos-title"
            className="mt-6 max-w-[13ch] text-[clamp(2.6rem,10.5vw,4.75rem)] leading-[0.95] tracking-[-0.03em]"
          >
            {christmas.title}
          </h2>
          <p className="mt-6 max-w-xs text-paper/75">{christmas.intro}</p>
          <p className="mt-6 text-sm text-gold-light">{christmas.validity}</p>
        </header>

        <ul
          data-ornaments
          data-lenis-prevent-horizontal
          className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-6 overflow-x-auto border-t border-gold-light/25 px-[var(--gutter)] pb-2 md:col-span-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:border-t-0 md:px-0"
        >
          {picks.map(({ treatment: t, line, image }, i) => {
            if (!t) return null;
            const name = fullName(t);
            return (
              <li key={t.id} className="w-[68vw] max-w-72 shrink-0 snap-center md:w-auto md:max-w-none">
                <div data-ornament className="flex origin-top flex-col items-center">
                  <span aria-hidden="true" data-thread className={`block w-px origin-top bg-gold-light/70 ${THREADS[i]}`} />
                  <div className="relative aspect-square w-full">
                    {/* Círculo abierto del logo: la abertura queda arriba, donde entra el hilo */}
                    <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
                      <circle
                        data-ring
                        cx="50"
                        cy="50"
                        r="49"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                        pathLength={100}
                        strokeDasharray="91 9"
                        transform="rotate(-73.8 50 50)"
                        className="text-gold-light"
                      />
                    </svg>
                    <div className="absolute inset-[7%] overflow-hidden rounded-full bg-ink">
                      <Image
                        data-ornament-img
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 768px) 22vw, 60vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div data-ornament-text className="mt-6 text-center">
                  <h3 className="font-display text-[1.75rem] leading-tight">{t.name}</h3>
                  <p className="mx-auto mt-2 max-w-[24ch] text-sm text-paper/75">{line}</p>
                  <dl className="mt-4 flex items-center justify-center gap-4">
                    {t.durationMin && (
                      <>
                        <div>
                          <dt className="sr-only">Duración</dt>
                          <dd className="text-sm text-paper/75">{formatDuration(t.durationMin)}</dd>
                        </div>
                        <span aria-hidden="true" className="h-px w-6 bg-gold-light/50" />
                      </>
                    )}
                    <div>
                      <dt className="sr-only">Precio</dt>
                      <dd className="font-display text-2xl tabular-nums">{formatPrice(t)}</dd>
                    </div>
                  </dl>
                  <ButtonAnchor
                    href={whatsappUrl(`Hola, quiero regalar ${name} (${formatPrice(t)}) esta Navidad.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost-light"
                    size="sm"
                    className="mt-5"
                    aria-label={`Regalar ${name} por WhatsApp`}
                  >
                    Regalar
                  </ButtonAnchor>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
