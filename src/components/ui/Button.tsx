import Link from "next/link";
import { ArrowRight } from "lucide-react";

const variants = {
  solid: "border-blue bg-blue text-white hover:border-blue-deep hover:bg-blue-deep",
  outline: "border-blue text-blue hover:bg-blue hover:text-white",
  light: "border-white text-white hover:bg-white hover:text-ink",
};

type Props = { href: string; children: React.ReactNode; variant?: keyof typeof variants; className?: string };

export function Button({ href, children, variant = "solid", className = "" }: Props) {
  // In-page links stay native: the router ignores a second click on the same hash.
  const Tag = href.startsWith("#") ? "a" : Link;
  return (
    <Tag
      href={href}
      className={`group inline-flex min-h-14 items-center justify-between gap-8 border px-6 text-[0.9375rem] font-bold leading-none transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
    </Tag>
  );
}
