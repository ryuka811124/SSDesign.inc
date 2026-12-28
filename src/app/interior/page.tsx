import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { HoverVeil } from "@/components/ui/HoverVeil";
import { interiorImage, interiorPhotos, interiorProjects } from "@/data/interior";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/interior", "内装デザイン", "札幌・小樽の民泊、賃貸物件、店舗など、SPEED STICK DESIGNSが手がけた内装デザインの実績をご紹介します。");

export default function InteriorPage() {
  const lead = interiorProjects.find((p) => p.slug === "the-landscape")!;
  return (
    <>
      <div className="on-dark bg-navy pb-section text-white">
        <div className="relative">
          <Image src={interiorImage(lead.slug, 3)} alt="THE LANDSCAPEのダイニングスペース" width={1024} height={682} loading="eager" sizes="100vw" className="h-[clamp(18rem,44svh,26rem)] w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/25 to-navy/60" />
          <div className="site-container absolute inset-x-0 top-0 pt-6"><Crumbs current="内装デザイン" /></div>
          <div className="site-container absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 pb-8">
            <h1 className="text-title font-bold leading-[1.15] tracking-[-0.03em]">内装デザイン</h1>
            <Link href={`/interior/${lead.slug}`} className="inline-flex min-h-11 items-center font-en font-bold underline underline-offset-8 hover:text-aqua">{lead.name}</Link>
          </div>
        </div>
        <ul className="site-container grid grid-cols-2 gap-x-4 gap-y-8 pt-14 md:gap-x-8 md:gap-y-12 lg:grid-cols-3">
          {interiorProjects.map((p) => (
            <li key={p.slug}>
              <Link href={`/interior/${p.slug}`} className="group block">
                <span className="relative block overflow-hidden">
                  <Image src={interiorImage(p.slug)} alt="" width={interiorPhotos(p.slug)[0][0]} height={interiorPhotos(p.slug)[0][1]} sizes="(min-width: 1024px) 28vw, 45vw" className="aspect-[3/2] zoom w-full object-cover" />
                  <HoverVeil />
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-bold leading-snug group-hover:text-aqua md:text-lg">{p.name}</span>
                  <span className="shrink-0 text-xs text-mist">写真{interiorPhotos(p.slug).length}枚</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ContactBand />
    </>
  );
}
