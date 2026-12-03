"use client";

import { useRef } from "react";
import { gsap, MOTION, SplitText, useGSAP } from "@/components/motion/gsap";
import { Logo } from "@/components/ui/Logo";

const TEXT =
  "Aquí el tiempo baja el ritmo. Manos que escuchan, aceites tibios y una piel que vuelve a brillar.";

/** Manifiesto: las palabras pasan de arena a tinta mientras lees (scrub). */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        const split = SplitText.create(text.current, { type: "words", autoSplit: true });
        gsap.fromTo(
          split.words,
          { color: "var(--color-sand-400)" },
          {
            color: "var(--color-ink)",
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: text.current, start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        gsap.fromTo(
          mark.current,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "power2.inOut",
            duration: 2,
            scrollTrigger: { trigger: root.current, start: "top 70%" },
          },
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Nuestra forma de cuidar" className="grain bg-paper py-24 md:py-40">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div ref={mark} className="md:col-span-3">
          <Logo weight="fine" tone="gold" className="h-28 md:h-44" />
        </div>
        <p
          ref={text}
          className="font-display text-[clamp(2rem,8.2vw,4.75rem)] leading-[1.08] tracking-[-0.02em] text-ink md:col-span-9"
        >
          {TEXT}
        </p>
      </div>
    </section>
  );
}
