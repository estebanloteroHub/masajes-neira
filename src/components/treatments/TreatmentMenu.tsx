"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { categories, facialExtras, treatmentsBy, type Category, type CategoryId } from "@/content/treatments";
import { formatEuro } from "@/lib/format";
import { TreatmentRow } from "./TreatmentRow";

/** Carta completa con pestañas fijas que siguen la lectura (scrollspy). */
export function TreatmentMenu() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [active, setActive] = useState<CategoryId>(categories[0].id);
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Una sección que solo roza la franja con su borde también cuenta como “intersecting”:
        // se ignora para que la pestaña no se quede en la anterior tras un salto con ancla.
        const visible = entries.filter((e) => e.isIntersecting && e.intersectionRect.height > 0);
        if (visible.length) setActive(visible[visible.length - 1].target.id as CategoryId);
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

          {c.groups ? (
            <GroupedList category={c} openId={openId} onToggle={toggle} />
          ) : (
            <ul className="border-t border-ink">
              {treatmentsBy(c.id).map((t) => (
                <TreatmentRow key={t.id} treatment={t} open={openId === t.id} onToggle={() => toggle(t.id)} />
              ))}
            </ul>
          )}

          {c.id === "facial" && <FacialExtras />}
        </section>
      ))}

      <p className="shell mt-12 text-sm text-stone">Precios con IVA incluido.</p>
    </>
  );
}

type GroupedProps = { category: Category; openId: string | null; onToggle: (id: string) => void };

function GroupedList({ category: c, openId, onToggle }: GroupedProps) {
  const groups = c.groups ?? [];
  return (
    <>
      <nav aria-label={`Apartados de ${c.name.toLowerCase()}`} className="mb-10">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
          {groups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${c.id}-${g.id}`}
                className="inline-flex min-h-11 items-center underline decoration-gold/50 underline-offset-[6px] hover:decoration-ink"
              >
                {g.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-14 md:space-y-20">
        {groups.map((g) => (
          <div key={g.id} id={`${c.id}-${g.id}`}>
            <div className="flex flex-col gap-1 pb-3 md:flex-row md:items-baseline md:justify-between md:gap-10">
              <h3 className="font-display text-3xl italic leading-tight text-gold-deep md:text-4xl">{g.name}</h3>
              <p className="max-w-sm text-sm text-stone md:text-right">{g.line}</p>
            </div>
            <ul className="border-t border-ink">
              {treatmentsBy(c.id, g.id).map((t) => (
                <TreatmentRow
                  key={t.id}
                  treatment={t}
                  headingLevel={4}
                  open={openId === t.id}
                  onToggle={() => onToggle(t.id)}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

function FacialExtras() {
  return (
    <div className="grain mt-16 rounded-[1.75rem] bg-sand-50 p-6 md:mt-20 md:p-10">
      <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-10">
        <h3 className="font-display text-3xl italic leading-tight text-gold-deep md:text-4xl">Para sumar a tu ritual</h3>
        <p className="text-sm text-stone">La luz LED va incluida en todos los tratamientos.</p>
      </div>
      <dl className="mt-6 grid border-t border-sand-300 md:grid-cols-2 md:gap-x-12">
        {facialExtras.map((e) => (
          <div key={e.name} className="flex items-baseline justify-between gap-4 border-b border-sand-300 py-4">
            <dt className="min-w-0">
              <span className="block font-display text-xl leading-tight">{e.name}</span>
              <span className="mt-0.5 block text-sm text-stone">{e.line}</span>
            </dt>
            <dd className="shrink-0 font-display text-xl tabular-nums">+{formatEuro(e.price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
