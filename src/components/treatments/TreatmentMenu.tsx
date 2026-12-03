"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { categories, treatmentsBy, type CategoryId } from "@/content/treatments";
import { TreatmentRow } from "./TreatmentRow";

/** Carta completa con pestañas fijas que siguen la lectura (scrollspy). */
export function TreatmentMenu() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [active, setActive] = useState<CategoryId>(categories[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id as CategoryId);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    categories.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        aria-label="Categorías de tratamientos"
        className="sticky top-[var(--header-h)] z-30 border-y border-sand-200 bg-paper/85 backdrop-blur-xl"
      >
        <ul data-lenis-prevent-horizontal className="shell no-scrollbar flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                aria-current={active === c.id ? "true" : undefined}
                className="flex h-10 items-center rounded-full border border-sand-300 px-4 text-sm transition-colors duration-300 hover:border-ink aria-[current=true]:border-ink aria-[current=true]:bg-ink aria-[current=true]:text-paper"
              >
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {categories.map((c) => (
        <section key={c.id} id={c.id} aria-labelledby={`h-${c.id}`} className="shell pt-16 md:pt-24">
          <header className="mb-6 flex items-end justify-between gap-6 md:mb-10">
            <div>
              <h2 id={`h-${c.id}`} className="text-h2">
                {c.name}
              </h2>
              <p className="mt-1 font-display text-xl italic text-gold-deep">{c.line}</p>
            </div>
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full md:size-28">
              <Image src={c.image.src} alt="" fill sizes="7rem" className="object-cover" />
            </div>
          </header>
          <ul className="border-t border-ink">
            {treatmentsBy(c.id).map((t) => (
              <TreatmentRow
                key={t.id}
                treatment={t}
                open={openId === t.id}
                onToggle={() => setOpenId((cur) => (cur === t.id ? null : t.id))}
              />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
