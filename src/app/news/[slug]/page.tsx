import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { Button } from "@/components/ui/Button";
import { Crumbs } from "@/components/ui/Crumbs";
import { formatDate, news } from "@/data/news";
import { pageMeta } from "@/lib/page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => news.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const n = news.find((x) => x.slug === slug)!;
  return pageMeta(`/news/${slug}`, `[${n.category}] ${n.title}`, n.body.join(""));
}

export default async function NewsEntryPage({ params }: Props) {
  const { slug } = await params;
  const n = news.find((x) => x.slug === slug)!;
  return (
    <>
      <article className="mx-auto max-w-[52rem] px-gutter pb-section pt-6">
        <Crumbs trail={[["/news", "お知らせ"]]} current={n.title} />
        <p className="mt-10 flex gap-5 text-sm"><time dateTime={n.date} className="font-en font-semibold">{formatDate(n.date)}</time>{n.category}</p>
        <h1 className="mt-2 text-[clamp(1.75rem,4vw,3rem)] font-bold leading-snug">{n.title}</h1>
        <div className="mt-8 space-y-2 text-[1.0625rem]">{n.body.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {n.images.map((src, i) => (
            <Image key={src} src={src} alt={`${n.title}の写真 ${i + 1}`} width={1024} height={683} loading={i ? "lazy" : "eager"} sizes="(min-width: 640px) 22rem, 92vw" className="w-full" />
          ))}
        </div>
        <Button href="/news" variant="outline" className="mt-12">お知らせ一覧へ</Button>
      </article>
      <ContactBand />
    </>
  );
}
