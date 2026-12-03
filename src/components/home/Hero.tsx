"use client";

import { useRef } from "react";
import { gsap, MOTION, ScrollTrigger, SplitText, useGSAP } from "@/components/motion/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { media } from "@/content/media";
import { site } from "@/content/site";
import { asset } from "@/lib/paths";

/**
 * Hero “portal”: el vídeo vive dentro del círculo abierto del logo.
 * Carga → las letras suben, el círculo se dibuja y se abre.
 * Scroll → el portal se expande a pantalla completa y aparece la frase.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const portal = useRef<HTMLDivElement>(null);
  const portalInner = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const footer = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const phrase = useRef<HTMLParagraphElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION.ok, () => {
        const geo = () => ({ r: ring.current!.offsetWidth / 2 - 12, cy: ring.current!.offsetTop });

        // — Secuencia de entrada
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        const split = SplitText.create(word.current, {
          type: "chars",
          mask: "chars",
          autoSplit: true,
          onSplit(self) {
            gsap.set(word.current, { visibility: "visible" });
            return gsap.from(self.chars, { yPercent: 115, duration: 1.4, stagger: 0.07, delay: 0.15 });
          },
        });

        const { r, cy } = geo();
        intro
          .fromTo(
            portalInner.current,
            { clipPath: `circle(0px at 50% ${cy}px)` },
            {
              clipPath: `circle(${r}px at 50% ${cy}px)`,
              duration: 1.8,
              ease: "expo.inOut",
              onComplete: () => gsap.set(portalInner.current, { clipPath: "none" }),
            },
            0.2,
          )
          .fromTo(
            ring.current!.querySelector("circle"),
            { strokeDashoffset: 100 },
            { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" },
            0.35,
          )
          .from(footer.current, { autoAlpha: 0, y: 18, duration: 1.2 }, 1.1);

        // Cabecera en blanco solo mientras el vídeo ocupa la pantalla bajo ella
        let opened = false;
        let passed = false;
        const syncHeader = () => {
          if (opened && !passed) document.documentElement.dataset.header = "light";
          else delete document.documentElement.dataset.header;
        };

        // — Scroll: el portal se abre
        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              opened = self.progress > 0.55;
              syncHeader();
            },
          },
        });

        ScrollTrigger.create({
          trigger: root.current,
          start: "bottom top+=72",
          onEnter: () => {
            passed = true;
            syncHeader();
          },
          onLeaveBack: () => {
            passed = false;
            syncHeader();
          },
        });

        scroll
          .fromTo(
            portal.current,
            { clipPath: () => `circle(${geo().r}px at 50% ${geo().cy}px)` },
            {
              clipPath: () =>
                `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at 50% ${window.innerHeight / 2}px)`,
              duration: 1,
            },
            0,
          )
          .to(word.current, { yPercent: -35, autoAlpha: 0, duration: 0.55 }, 0)
          .to(ring.current, { scale: 2.6, autoAlpha: 0, duration: 0.5 }, 0)
          .to(footer.current, { autoAlpha: 0, y: 24, duration: 0.25 }, 0)
          .to(veil.current, { autoAlpha: 1, duration: 0.35 }, 0.6)
          .fromTo(phrase.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35 }, 0.68);

        return () => {
          split.revert();
          delete document.documentElement.dataset.header;
        };
      });

      mm.add(MOTION.reduced, () => {
        video.current?.pause();
      });

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={`${site.name}, ${site.descriptor.toLowerCase()} en ${site.city}`}
      className="grain relative h-[100svh] overflow-hidden bg-paper [--cy:49svh] [--r:min(37vw,24svh)] md:[--cy:59svh] md:[--r:min(16vw,25svh)]"
    >
      {/* Vídeo dentro del portal circular */}
      <div
        ref={portal}
        className="absolute inset-0 z-10 [clip-path:circle(var(--r)_at_50%_var(--cy))] will-change-[clip-path]"
      >
        <div
          ref={portalInner}
          data-portal-inner
          className="absolute inset-0 [.js_&]:[clip-path:circle(0_at_50%_var(--cy))] motion-reduce:[.js_&]:[clip-path:none]"
        >
          <video
            ref={video}
            className="h-full w-full object-cover"
            src={asset(media.heroVideo.src)}
            poster={asset(media.heroPoster.src)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div ref={veil} className="invisible absolute inset-0 bg-ink/35 opacity-0" />
        </div>
      </div>

      {/* Filete dorado: el círculo abierto del logo */}
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[var(--cy)] z-20 size-[calc(var(--r)*2+24px)] -translate-x-1/2 -translate-y-1/2"
      >
        <svg viewBox="0 0 100 100" className="size-full -rotate-[70deg] overflow-visible">
          <circle
            cx="50"
            cy="50"
            r="49.5"
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            pathLength={100}
            strokeDasharray="91 9"
          />
        </svg>
      </div>

      {/* Logotipo: queda por detrás del portal, que “muerde” la base de las letras */}
      <h1 className="pointer-events-none absolute inset-x-0 bottom-[calc(100svh-var(--cy)+var(--r)*0.55)] z-0 text-center">
        <span className="sr-only">
          {site.name}, {site.descriptor.toLowerCase()} en {site.city}
        </span>
        <span
          ref={word}
          aria-hidden="true"
          data-reveal-hidden
          className="block font-display text-[33vw] leading-[0.8] tracking-[-0.045em] text-ink md:text-[min(21vw,19rem)]"
        >
          Neira
        </span>
      </h1>

      {/* Pie del hero */}
      <div
        ref={footer}
        className="shell absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-center md:flex-row md:items-end md:justify-between md:pb-8 md:text-left"
      >
        <p className="max-w-[17rem] font-display text-xl italic leading-snug text-ink md:text-2xl [@media(max-height:620px)]:hidden">
          {site.descriptor} en {site.city}
        </p>
        <div className="flex w-full max-w-sm gap-2 md:w-auto md:max-w-none">
          <ButtonLink href="/reservar/" className="flex-1 md:flex-none">
            Reservar cita
          </ButtonLink>
          <ButtonLink href="/tratamientos/" variant="outline" className="flex-1 bg-paper/60 backdrop-blur md:flex-none">
            Tratamientos
          </ButtonLink>
        </div>
      </div>

      {/* Frase que aparece con el portal abierto */}
      <p
        ref={phrase}
        className="invisible absolute inset-x-0 top-1/2 z-30 -translate-y-1/2 px-[var(--gutter)] text-center font-display text-h1 italic text-paper opacity-0"
      >
        Un ritual
        <br />
        para cada piel.
      </p>
    </section>
  );
}
