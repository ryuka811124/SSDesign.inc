import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stroke } from "./Stroke";

/** Wide brush-ended link: the landing page's "MORE" and contact actions. */
export function StrokeLink({ href, children, brush = 3 }: { href: string; children: React.ReactNode; brush?: 1 | 2 | 3 | 4 | 5 }) {
  return (
    <Link href={href} className="relative flex h-18 w-full max-w-[34rem] items-center text-white md:h-22">
      <Stroke brush={brush} />
      <span className="relative flex items-center gap-5 pl-[11%] text-lg font-bold md:text-xl">
        {children}
        <ArrowRight aria-hidden className="hidden size-5 sm:block" strokeWidth={2} />
      </span>
    </Link>
  );
}
