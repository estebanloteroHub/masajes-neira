"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

let lenis: Lenis | null = null;

/** Acceso a la instancia (p. ej. para bloquear el scroll con el menú abierto). */
export function getLenis() {
  return lenis;
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Scroll suave con Lenis sincronizado con el ticker de GSAP.
 * Se desactiva con prefers-reduced-motion y en táctil (scroll nativo).
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Los saltos a anclas respetan el `scroll-margin-top` de globals.css (cabecera + pestañas):
    // no hace falta un offset extra, o se sumarían los dos.
    const instance = new Lenis({ lerp: 0.1, anchors: true });
    lenis = instance;
    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenis = null;
    };
  }, []);

  // Al cambiar de ruta: arriba del todo (o al ancla, si la hay) y recalcular triggers
  useEffect(() => {
    const target = window.location.hash ? document.querySelector(window.location.hash) : null;
    if (target instanceof HTMLElement) {
      lenis?.scrollTo(target, { immediate: true, force: true });
    } else {
      lenis?.scrollTo(0, { immediate: true, force: true });
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
