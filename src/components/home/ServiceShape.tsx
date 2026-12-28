import type { CSSProperties } from "react";

/**
 * A slanted white band in front, then a blue body that dissolves into the background.
 * Its last bristles keep the brush finish. Percentages follow the slant of the brush art (46 of 1000).
 */
export function ServiceShape({ color, brush, number }: { color: string; brush: number; number: string }) {
  return (
    <span aria-hidden className="absolute inset-0">
      <span
        className="service-body absolute inset-0"
        style={{ "--brush": `url(/images/brush/brush-${brush}.svg)`, background: color } as CSSProperties}
      />
      <span className="service-band absolute inset-0 bg-white" />
      <span className="absolute inset-y-0 left-0 flex w-[15.6%] items-center justify-center font-en text-sm font-extrabold text-blue lg:text-lg">
        {number}
      </span>
    </span>
  );
}
