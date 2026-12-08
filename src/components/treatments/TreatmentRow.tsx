"use client";

import Image from "next/image";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { PlusIcon } from "@/components/ui/Icons";
import { fullName, treatmentImage, type Treatment } from "@/content/treatments";
import { formatEuro, formatMeta, formatOptionPrice, formatPrice } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  treatment: Treatment;
  open: boolean;
  onToggle: () => void;
  /** Nivel del título según dónde esté la fila (bajo un h2 o bajo un h3 de grupo) */
  headingLevel?: 3 | 4;
};

/** Fila de la carta: nombre y precio. Al tocarla despliega todo lo demás. */
export function TreatmentRow({ treatment: t, open, onToggle, headingLevel = 3 }: Props) {
  const panelId = `detalle-${t.id}`;
  const buttonId = `fila-${t.id}`;
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const meta = formatMeta(t);
  const image = treatmentImage(t);
  const facts = [
    ...(t.frequency ? [{ label: "Frecuencia", value: t.frequency }] : []),
    ...(t.pack ? [{ label: `Bono ${t.pack.sessions} sesiones`, value: formatEuro(t.pack.price) }] : []),
    ...(t.options ?? []).map((o) => ({ label: o.label, value: formatOptionPrice(o) })),
  ];

  return (
    <li className="border-b border-sand-200">
      <Heading className="font-sans text-base tracking-normal">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group/row flex w-full items-center gap-4 py-5 text-left md:py-6"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-display text-[1.45rem] leading-tight tracking-[-0.01em] transition-colors group-hover/row:text-gold-deep md:text-[1.75rem]">
              {t.name}
            </span>
            {meta && <span className="mt-1 block text-sm text-stone">{meta}</span>}
            <span className="sr-only">. {open ? "Ocultar detalles" : "Ver detalles"}</span>
          </span>
          <span className="flex flex-col items-end">
            {t.priceBefore && (
              <s className="text-sm tabular-nums text-stone">
                <span className="sr-only">Antes </span>
                {formatEuro(t.priceBefore)}
              </s>
            )}
            <span className="font-display text-[1.45rem] tabular-nums md:text-[1.75rem]">{formatPrice(t)}</span>
          </span>
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-sand-300 text-ink transition-[transform,background-color,color] duration-500 ease-[var(--ease-expo)] group-hover/row:border-ink group-aria-expanded/row:rotate-45 group-aria-expanded/row:bg-ink group-aria-expanded/row:text-paper"
          >
            <PlusIcon />
          </span>
        </button>
      </Heading>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        data-open={open || undefined}
        className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-expo)] data-[open]:grid-rows-[1fr]"
      >
        <div className="overflow-hidden">
          <div className="flex gap-5 pb-8 md:gap-10 md:pb-10">
            <div className="arch relative aspect-[3/4] w-24 shrink-0 self-start overflow-hidden bg-sand-100 md:w-52">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 13rem, 6rem"
                className={image.fit === "contain" ? "object-contain p-3 md:p-8" : "object-cover"}
              />
            </div>
            <div className="min-w-0 flex-1 md:max-w-xl">
              <p className="text-ink md:text-lg">{t.summary}</p>
              {t.forWhom && <p className="mt-2 text-sm text-stone">{t.forWhom}</p>}

              {t.includes && (
                <ul className="mt-4 space-y-1.5 text-sm text-stone">
                  {t.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {facts.length > 0 && (
                <dl className="mt-5 divide-y divide-sand-200 border-y border-sand-200 text-sm">
                  {facts.map((f) => (
                    <div key={f.label} className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-stone">{f.label}</dt>
                      <dd className="text-right tabular-nums text-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {t.note && <p className="mt-4 text-xs text-stone">{t.note}</p>}
              {t.placeholder && <p className="mt-4 text-xs italic text-stone">Precio y duración orientativos.</p>}

              <div className="mt-6 flex flex-wrap gap-2">
                <ButtonLink href={`/reservar/?t=${t.id}`} size="sm">
                  Reservar
                </ButtonLink>
                <ButtonAnchor
                  href={whatsappUrl(`Hola, tengo una duda sobre “${fullName(t)}”.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                >
                  Preguntar
                </ButtonAnchor>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
