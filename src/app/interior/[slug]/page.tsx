import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { interiorImage, interiorPhotos, interiorProjects } from "@/data/interior";
import { pageMeta } from "@/lib/page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => interiorProjects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = interiorProjects.find((x) => x.slug === slug)!;
  return pageMeta(`/interior/${slug}`, `${project.name}｜内装デザイン`, project.description?.join("") ?? `${project.name}の内装デザインの写真をご紹介します。`);
}

export default async function InteriorProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = interiorProjects.findIndex((x) => x.slug === slug);
  const p = interiorProjects[i];
  const photos = interiorPhotos(slug);
  const prev = interiorProjects[i - 1];
  const next = interiorProjects[i + 1];
  return (
    <>
      <article className="site-container pb-section pt-6">
        <Crumbs trail={[["/interior", "内装デザイン"]]} current={p.name} />
        <div className="grid gap-6 pb-12 pt-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-[1.12] tracking-[-0.03em]">{p.name}</h1>
          {p.description && <div>{p.description.map((d) => <p key={d}>{d}</p>)}</div>}
        </div>
        <p className="mb-4 text-sm text-text-sub">写真 {photos.length}枚</p>
        <ul className="grid grid-flow-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {photos.map(([w, h], n) => (
            <li key={n} className={h > w ? "sm:row-span-2" : ""}>
              <Image
                src={interiorImage(p.slug, n + 1)}
                alt={`${p.name}の写真 ${n + 1}`}
                width={w}
                height={h}
                loading={n ? "lazy" : "eager"}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className={`w-full object-cover ${h > w ? "sm:h-full" : "aspect-[3/2]"}`}
              />
            </li>
          ))}
        </ul>
        <nav aria-label="前後の実績" className="mt-14 flex justify-between gap-6 border-t border-line pt-6 font-bold">
          {prev ? <Link href={`/interior/${prev.slug}`} className="inline-flex min-h-11 items-center gap-3 hover:text-blue"><ArrowLeft aria-hidden className="size-5" />{prev.name}</Link> : <span />}
          {next && <Link href={`/interior/${next.slug}`} className="inline-flex min-h-11 items-center gap-3 text-right hover:text-blue">{next.name}<ArrowRight aria-hidden className="size-5" /></Link>}
        </nav>
      </article>
      <ContactBand />
    </>
  );
}
