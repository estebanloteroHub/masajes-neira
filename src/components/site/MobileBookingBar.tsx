"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappUrl } from "@/lib/whatsapp";

/** Reserva siempre al alcance del pulgar (solo móvil). Aparece tras el primer pantallazo. */
export function MobileBookingBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden = pathname.startsWith("/reservar");

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (hidden) return null;

  return (
    <div
      data-visible={visible || undefined}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex translate-y-[150%] items-center gap-2 rounded-full border border-sand-200 bg-paper/85 p-1.5 shadow-[0_18px_40px_-18px_rgb(30_26_21/0.35)] backdrop-blur-xl transition-transform duration-700 ease-[var(--ease-expo)] data-[visible]:translate-y-0 md:hidden"
    >
      <ButtonLink href="/reservar/" className="flex-1">
        Reservar cita
      </ButtonLink>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="flex size-12 items-center justify-center rounded-full border border-ink/15 text-ink"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
