import Image from "next/image";
import type { Product } from "@/content/products";
import { formatEuro } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { product: Product; sizes?: string; className?: string };

export function ProductCard({ product, sizes = "(min-width: 1024px) 22vw, 60vw", className = "" }: Props) {
  return (
    <article className={`group/product ${className}`}>
      <div className="arch relative aspect-[4/5] overflow-hidden bg-sand-100">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover/product:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-3 py-1 text-xs text-ink backdrop-blur">
          Próximamente
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-tight tracking-[-0.01em]">{product.name}</h3>
          <p className="text-sm text-stone">{product.size}</p>
        </div>
        <p className="font-display text-xl tabular-nums">{formatEuro(product.price)}</p>
      </div>
      <a
        href={whatsappUrl(`Hola, me interesa “${product.name}”. ¿Me avisáis cuando esté disponible?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center text-sm text-gold-deep underline decoration-gold/40 underline-offset-4 hover:decoration-gold-deep"
      >
        Avisarme cuando llegue
      </a>
    </article>
  );
}
