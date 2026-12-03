"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { mainNav, site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { lockScroll } from "@/components/motion/SmoothScroll";

type Props = { open: boolean; onClose: () => void };

const links = [{ href: "/", label: "Inicio" }, ...mainNav];

/** Menú móvil a pantalla completa: se abre como una cortina de arena. */
export function Menu({ open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, onClose]);

  return (
    <div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      inert={!open}
      data-open={open || undefined}
      className="grain fixed inset-0 z-[60] flex flex-col bg-sand-50 text-ink transition-[clip-path] duration-700 ease-[var(--ease-expo)] [clip-path:inset(0_0_100%_0)] data-[open]:[clip-path:inset(0_0_0_0)] md:hidden"
    >
      <div className="shell flex h-[var(--header-h)] items-center justify-between">
        <span className="flex items-center gap-2.5">
          <Logo className="h-9 text-gold" />
          <span className="font-display text-[1.45rem] leading-none">Neira</span>
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className="-mr-2 h-11 px-2 text-[0.9375rem]">
          Cerrar
        </button>
      </div>

      <nav aria-label="Menú móvil" className="shell flex flex-1 flex-col justify-center">
        <ul>
          {links.map((item, i) => (
            <li key={item.href} className="overflow-hidden border-b border-sand-200 first:border-t">
              <Link
                href={item.href}
                onClick={onClose}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                className="block translate-y-full py-4 font-display text-[clamp(2.5rem,12vw,4rem)] leading-[1.05] tracking-[-0.02em] transition-transform duration-700 ease-[var(--ease-expo)] [[data-open]_&]:translate-y-0"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell grid gap-5 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-stone">
        <div>
          <p className="text-ink">{site.address}</p>
          {site.hours.map((h) => (
            <p key={h.days}>
              {h.days}: {h.time}
            </p>
          ))}
        </div>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink/20 text-ink"
        >
          <WhatsAppIcon /> Escribir por WhatsApp
        </a>
      </div>
    </div>
  );
}
