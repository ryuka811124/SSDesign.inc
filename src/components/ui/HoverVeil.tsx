import { ArrowRight } from "lucide-react";

/** Hover treatment for linked pictures. Place it after the image, inside a positioned box in a "group" link. */
export function HoverVeil({ label = "VIEW" }: { label?: string }) {
  return (
    <span aria-hidden className="veil">
      <span className="veil-frame" />
      <span className="veil-tag">
        <span>{label}<ArrowRight className="size-4" strokeWidth={2} /></span>
      </span>
    </span>
  );
}
