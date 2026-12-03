"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Menu } from "./Menu";

/**
 * Cabecera fija. Tres estados:
 *  - top: transparente sobre fondo claro
 *  - solid: fondo blanco translúcido al hacer scroll
 *  - light (html[data-header="light"]): texto blanco sobre imagen/vídeo (lo activa el hero)
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar el menú al navegar
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <header
        data-scrolled={scrolled || undefined}
        className="site-header group/header fixed inset-x-0 top-0 z-50 text-ink transition-[color,background-color,box-shadow] duration-500 data-[scrolled]:bg-paper/80 data-[scrolled]:shadow-[0_1px_0_0_rgb(30_26_21/0.06)] data-[scrolled]:backdrop-blur-xl [html[data-header=light]_&]:bg-transparent [html[data-header=light]_&]:text-paper [html[data-header=light]_&]:shadow-none [html[data-header=light]_&]:backdrop-blur-none"
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Neira, ir al inicio">
            <Logo className="h-9 text-gold-deep [html[data-header=light]_&]:text-paper" />
            <span className="font-display text-[1.45rem] leading-none tracking-[-0.01em]">Neira</span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
            {mainNav.slice(0, 2).map((item) => {
              const active = pathname.startsWith(item.href.replace(/\/$/, ""));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="relative py-2 text-[0.9375rem] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              );
            })}
            <ButtonLink
              href="/reservar/"
              size="sm"
              className="[html[data-header=light]_&]:bg-paper [html[data-header=light]_&]:text-ink"
            >
              Reservar cita
            </ButtonLink>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="-mr-2 flex h-11 items-center gap-3 px-2 text-[0.9375rem] md:hidden"
          >
            Menú
            <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 self-end bg-current" />
            </span>
          </button>
        </div>
      </header>
      <Menu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
