import Link from "next/link";
import { mainNav, site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="grain overflow-hidden bg-sand-50 pb-28 pt-20 md:pb-10">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <p className="font-display text-h3 italic text-ink">Te esperamos en {site.city}.</p>
          <p className="mt-4 text-stone">{site.address}</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-gold-deep underline decoration-gold/40 underline-offset-4 hover:decoration-gold-deep"
          >
            Cómo llegar
          </a>
        </div>

        <div className="col-span-2 md:col-span-3">
          <h2 className="font-sans text-sm tracking-normal text-stone">Horario</h2>
          <ul className="mt-3 space-y-1">
            {site.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 md:block">
                <span>{h.days}</span> <span className="tabular-nums text-stone md:block">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-sans text-sm tracking-normal text-stone">Explorar</h2>
          <ul className="mt-3 space-y-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold-deep">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-sans text-sm tracking-normal text-stone">Contacto</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-gold-deep">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-deep">
                Instagram
              </a>
            </li>
            <li className="tabular-nums text-stone">{site.phoneLabel}</li>
          </ul>
        </div>
      </div>

      <div className="shell mt-16">
        <div className="rule-gold" />
        <p
          aria-hidden="true"
          className="text-gold -mb-[0.16em] mt-6 select-none text-center font-display text-[30vw] leading-[0.8] tracking-[-0.04em] md:text-[24vw]"
        >
          Neira
        </p>
      </div>

      <div className="shell mt-8 flex flex-col gap-2 text-xs text-stone md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Neira. Masajes y estética.</p>
        <p>Maqueta en desarrollo: precios, fotos y datos de contacto provisionales.</p>
      </div>
    </footer>
  );
}
