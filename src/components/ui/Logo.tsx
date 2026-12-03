import type { CSSProperties } from "react";
import { asset } from "@/lib/paths";

type Props = {
  /** `bold` para tamaños pequeños (cabecera), `fine` para tamaños grandes */
  weight?: "bold" | "fine";
  className?: string;
  /** Color del trazo; por defecto el color de texto actual */
  tone?: "current" | "gold";
};

/**
 * Logo de línea (mujer en círculo abierto). El PNG es solo una máscara:
 * el color lo pone CSS, así puede ser oro, tinta o blanco.
 */
export function Logo({ weight = "bold", className = "", tone = "current" }: Props) {
  const url = `url(${asset(weight === "bold" ? "/brand/neira-mark-bold.png" : "/brand/neira-mark.png")})`;
  const style: CSSProperties = {
    WebkitMaskImage: url,
    maskImage: url,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    background: tone === "gold" ? "var(--gold-sheen)" : "currentColor",
  };
  return <span aria-hidden="true" className={`inline-block aspect-[8/9] ${className}`} style={style} />;
}
