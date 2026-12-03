import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { adminModules } from "@/content/admin";

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s — Panel Neira" },
  robots: { index: false, follow: false },
};

/**
 * Panel de administración (maqueta). Mismo dominio que la web, layout propio y sin Lenis.
 * Fase 3: proteger con proxy.ts + sesión (roles owner/staff).
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-svh bg-sand-50 text-ink md:grid md:grid-cols-[15rem_1fr]">
      <aside className="border-b border-sand-200 bg-paper md:sticky md:top-0 md:h-svh md:border-b-0 md:border-r">
        <div className="flex h-16 items-center gap-2.5 px-5">
          <Logo className="h-8 text-gold-deep" />
          <span className="font-display text-xl">Neira</span>
          <span className="ml-auto rounded-full bg-sand-100 px-2 py-0.5 text-xs text-stone md:ml-1">Panel</span>
        </div>
        <nav aria-label="Módulos" className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible md:pb-0">
          <Link href="/admin/" className="shrink-0 rounded-lg bg-sand-100 px-3 py-2 text-sm text-ink">
            Resumen
          </Link>
          {adminModules.map((m) => (
            <span
              key={m.id}
              aria-disabled="true"
              className="flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-stone"
            >
              {m.label}
              <span className="hidden text-[0.6875rem] text-sand-400 md:inline">pronto</span>
            </span>
          ))}
        </nav>
        <div className="hidden px-5 pt-8 text-xs text-stone md:block">
          <Link href="/" className="underline underline-offset-4">
            Volver a la web
          </Link>
        </div>
      </aside>
      <main className="min-w-0">{children}</main>
    </div>
  );
}
