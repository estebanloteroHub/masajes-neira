import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "outline" | "light" | "ghost-light" | "gold";
type Size = "md" | "sm";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-sans tracking-[0.01em] transition-[background-color,color,border-color,transform] duration-500 ease-[var(--ease-expo)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.9375rem]",
  sm: "h-10 px-5 text-sm",
};

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-gold-deep",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-sand-100",
  "ghost-light": "border border-paper/50 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  gold: "bg-gold text-paper hover:bg-gold-deep",
};

export function buttonClasses(variant: Variant = "solid", size: Size = "md", extra = "") {
  return `${base} ${sizes[size]} ${variants[variant]} ${extra}`;
}

type LinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant, size, className, children, ...rest }: LinkProps) {
  return (
    <Link {...rest} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

type AnchorProps = Omit<ComponentProps<"a">, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Para enlaces externos (WhatsApp, mapas). */
export function ButtonAnchor({ variant, size, className, children, ...rest }: AnchorProps) {
  return (
    <a {...rest} className={buttonClasses(variant, size, className)}>
      {children}
    </a>
  );
}
