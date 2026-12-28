import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { interiorImage, interiorProjects } from "@/data/interior";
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
  const prev = interiorProjects[i - 1];
  const next = interiorProjects[i + 1];
  const small = p.width < 1000;
  return (
    <>
      <article className="site-container pb-section pt-6">
        <Crumbs trail={[["/interior", "内装デザイン"]]} current={p.name} />
        <div className="grid gap-6 pb-12 pt-8 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-[1.12] tracking-[-0.03em]">{p.name}</h1>
          {p.description && <div>{p.description.map((d) => <p key={d}>{d}</p>)}</div>}
        </div>
        <ul className={small ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4 md:grid-cols-2"}>
          {Array.from({ length: p.images }, (_, n) => (
            <li key={n} className={!small && n % 3 === 0 ? "md:col-span-2" : ""}>
              <Image
                src={interiorImage(p.slug, n + 1)}
                alt={`${p.name}の内装写真 ${n + 1}`}
                width={p.width}
                height={p.height}
                loading={n ? "lazy" : "eager"}
                sizes={small ? "(min-width: 1024px) 30vw, 92vw" : n % 3 === 0 ? "92vw" : "(min-width: 768px) 45vw, 92vw"}
                className="w-full"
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
