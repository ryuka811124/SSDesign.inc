import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HoverVeil } from "@/components/ui/HoverVeil";
import type { Work } from "@/types";

/** A web project's screen. It opens the client's site in a new tab when that site is live. */
export function SiteLink({ work, eager = false }: { work: Work; eager?: boolean }) {
  const image = (
    <Image
      src={work.image}
      alt={work.alt}
      width={619}
      height={549}
      loading={eager ? "eager" : "lazy"}
      sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 92vw"
      className="zoom w-full"
    />
  );
  if (!work.url) return image;
  return (
    <a href={work.url} target="_blank" rel="noopener noreferrer" className="group block">
      <span className="relative block overflow-hidden">
        {image}
        <HoverVeil label="VISIT SITE" />
      </span>
      <span className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-blue link-line">
        サイトを見る
        <ArrowUpRight aria-hidden className="size-4" />
        <span className="sr-only">（{work.client}、新しいタブで開きます）</span>
      </span>
    </a>
  );
}
