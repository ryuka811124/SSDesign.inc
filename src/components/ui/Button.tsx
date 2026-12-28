import type { ComponentProps, CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** bg, border and text at rest; then the leading edge, the fill and the text on hover. */
const variants = {
  solid: ["var(--color-blue)", "var(--color-blue)", "#fff", "var(--color-aqua)", "var(--color-navy)", "#fff"],
  bright: ["var(--color-blue)", "var(--color-blue)", "#fff", "var(--color-aqua)", "#fff", "var(--color-ink)"],
  outline: ["transparent", "var(--color-blue)", "var(--color-blue)", "var(--color-aqua)", "var(--color-blue)", "#fff"],
  light: ["rgb(3 11 30 / 0.35)", "rgb(255 255 255 / 0.7)", "#fff", "var(--color-aqua)", "#fff", "var(--color-ink)"],
} as const;

type Look = { children: ReactNode; variant?: keyof typeof variants; size?: "md" | "lg"; className?: string };

function look({ variant = "solid", size = "md", className = "" }: Omit<Look, "children">) {
  const [bg, bd, fg, lead, fill, on] = variants[variant];
  return {
    className: `btn ${size === "lg" ? "btn-lg" : ""} ${className}`,
    style: { "--bg": bg, "--bd": bd, "--fg": fg, "--lead": lead, "--fill": fill, "--on": on } as CSSProperties,
  };
}

function Face({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden className="btn-plate" />
      <span>{children}</span>
      <span aria-hidden className="btn-arrow">
        <ArrowRight strokeWidth={1.75} />
        <ArrowRight strokeWidth={1.75} />
      </span>
    </>
  );
}

/** A slanted plate, as in the first view's service shapes. On hover two planes sweep across it. */
export function Button({ href, children, ...rest }: Look & { href: string }) {
  // In-page links stay native: the router ignores a second click on the same hash.
  const Tag = href.startsWith("#") ? "a" : Link;
  return <Tag href={href} {...look(rest)}><Face>{children}</Face></Tag>;
}

export function ActionButton({ children, variant, size, className, ...rest }: Look & ComponentProps<"button">) {
  return <button {...rest} {...look({ variant, size, className })}><Face>{children}</Face></button>;
}
