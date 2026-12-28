import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { interiorImage, interiorProjects } from "@/data/interior";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/interior", "内装デザイン", "札幌・小樽の民泊、賃貸物件、店舗など、SPEED STICK DESIGNSが手がけた内装デザインの実績をご紹介します。");

export default function InteriorPage() {
  const byName = (slug: string) => interiorProjects.find((p) => p.slug === slug)!;
  const lead = byName("the-landscape");
  // Small originals are kept in the narrow row so they are never enlarged.
  const large = interiorProjects.filter((p) => p.width > 1000 && p !== lead);
  const small = interiorProjects.filter((p) => p.width <= 1000);
  return (
    <>
      <div className="on-dark bg-navy pb-section text-white">
        <div className="relative">
          <Image src={interiorImage(lead.slug, 3)} alt="THE LANDSCAPEのダイニングスペース" width={1024} height={682} loading="eager" sizes="100vw" className="h-[clamp(24rem,72svh,44rem)] w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/25 to-navy/60" />
          <div className="site-container absolute inset-x-0 top-0 pt-6"><Crumbs current="内装デザイン" /></div>
          <div className="site-container absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 pb-8">
            <h1 className="text-title font-bold leading-[1.15] tracking-[-0.03em]">内装デザイン</h1>
            <Link href={`/interior/${lead.slug}`} className="inline-flex min-h-11 items-center font-en font-bold underline underline-offset-8 hover:text-aqua">{lead.name}</Link>
          </div>
        </div>
        <ul className="grid gap-1 pt-1 sm:grid-cols-2 lg:grid-cols-6">
          {large.map((p, i) => <Tile key={p.slug} slug={p.slug} name={p.name} className={i < 1 ? "sm:col-span-2 lg:col-span-4 lg:row-span-2" : i < 3 ? "lg:col-span-2" : "lg:col-span-3"} big={i < 1} />)}
        </ul>
        <ul className="grid grid-cols-2 gap-1 pt-1 lg:grid-cols-4">
          {small.map((p) => <Tile key={p.slug} slug={p.slug} name={p.name} small />)}
        </ul>
      </div>
      <ContactBand />
    </>
  );
}

function Tile({ slug, name, className = "", big, small }: { slug: string; name: string; className?: string; big?: boolean; small?: boolean }) {
  return (
    <li className={className}>
      <Link href={`/interior/${slug}`} className="group relative block h-full min-h-full overflow-hidden focus-visible:z-10">
        <Image src={interiorImage(slug)} alt="" width={1024} height={683} sizes={small ? "(min-width: 1024px) 25vw, 50vw" : big ? "(min-width: 1024px) 67vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"} className="aspect-[3/2] size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute bottom-0 left-0 bg-navy px-4 py-2 text-sm font-bold group-hover:bg-blue md:text-base">{name}</span>
      </Link>
    </li>
  );
}
