"use client";

import Image, { type ImageProps } from "next/image";
import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "./gsap";

type Props = Omit<ImageProps, "fill"> & {
  /** Desplazamiento máximo en % (por defecto 10) */
  strength?: number;
  frameClassName?: string;
};

/** Imagen que se desliza dentro de su marco al hacer scroll (profundidad sutil). */
export function ParallaxImage({ strength = 10, frameClassName = "", className = "", alt, ...img }: Props) {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.ok, () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -strength },
          {
            yPercent: strength,
            ease: "none",
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={`relative overflow-hidden ${frameClassName}`}>
      <div data-parallax className="absolute -inset-y-[12%] inset-x-0">
        <Image {...img} alt={alt} fill className={`object-cover ${className}`} />
      </div>
    </div>
  );
}
