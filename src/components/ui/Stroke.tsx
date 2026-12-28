import type { CSSProperties } from "react";

export const strokeTones = {
  blue: "bg-blue",
  sky: "bg-sky",
  deep: "bg-blue-deep",
  aqua: "bg-aqua",
} as const;

type Props = { brush?: 1 | 2 | 3 | 4 | 5; tone?: keyof typeof strokeTones; className?: string };

/** The brush-ended parallelogram, as a background layer for a positioned parent. */
export function Stroke({ brush = 1, tone = "blue", className = "" }: Props) {
  return (
    <span
      aria-hidden
      className={`stroke absolute inset-0 ${strokeTones[tone]} ${className}`}
      style={{ "--brush": `url(/images/brush/brush-${brush}.svg)` } as CSSProperties}
    />
  );
}
