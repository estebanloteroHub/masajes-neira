"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/components/motion/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { categories, minPrice, treatmentsBy } from "@/content/treatments";
import { formatEuro } from "@/lib/format";

/**
 * Las familias de tratamientos como láminas a sangre que se apilan (sticky).
 * Al llegar la siguiente, la anterior se aleja y se oscurece.
 */
export function Rituals() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
        panels.forEach((panel, i) => {
          const img = panel.querySelector("[data-panel-img]");
          gsap.fromTo(
            img,
            { scale: 1.18 },
            { scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: true } },
          );
          const next = panels[i + 1];
          if (!next) return;
          gsap.to(panel.querySelector("[data-panel-card]"), {
            scale: 0.9,
            borderRadius: "1.5rem",
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
          gsap.to(panel.querySelector("[data-panel-shade]"), {
            opacity: 0.7,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="rituales-title" className="bg-paper">
      <div className="shell flex flex-col gap-4 pb-12 pt-8 md:flex-row md:items-end md:justify-between md:pb-16">
        <h2 id="rituales-title" className="max-w-[12ch] text-h2">
          Elige por dónde empezar
        </h2>
        <p className="max-w-xs text-stone">Tres familias de tratamientos. Precio cerrado, sin sorpresas.</p>
      </div>

      <ul>
        {categories.map((cat, i) => {
          const count = treatmentsBy(cat.id).length;
          return (
            <li key={cat.id} data-panel className="sticky top-0 h-[100svh] overflow-hidden bg-paper">
              <article
                data-panel-card
                aria-labelledby={`cat-${cat.id}`}
                className="relative h-full w-full origin-top overflow-hidden bg-ink text-paper"
              >
                <Image
                  data-panel-img
                  src={cat.image.src}
                  alt={cat.image.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_26_21/0.78)_0%,rgb(30_26_21/0.15)_45%,transparent_70%)]"
                />
                <div data-panel-shade aria-hidden="true" className="absolute inset-0 bg-ink opacity-0" />

                <div className="shell absolute inset-x-0 bottom-0 grid gap-6 pb-28 md:grid-cols-12 md:items-end md:pb-16">
                  <div className="md:col-span-8">
                    <p className="font-display text-xl italic text-gold-light md:text-2xl">{cat.line}</p>
                    <h3
                      id={`cat-${cat.id}`}
                      className={`mt-2 leading-[0.85] tracking-[-0.04em] ${
                        cat.name.length > 10 ? "text-[clamp(3.5rem,16vw,10rem)]" : "text-[clamp(4rem,19vw,13rem)]"
                      }`}
                    >
                      {cat.name}
                    </h3>
                  </div>
                  <div className="flex items-end justify-between gap-6 md:col-span-4 md:flex-col md:items-end">
                    <p className="text-sm text-paper/80 md:text-right">
                      {count} tratamientos
                      <br />
                      desde <span className="font-display text-2xl text-paper">{formatEuro(minPrice(cat.id))}</span>
                    </p>
                    <ButtonLink href={`/tratamientos/#${cat.id}`} variant="ghost-light" size="sm">
                      Ver {cat.name.toLowerCase()}
                    </ButtonLink>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
