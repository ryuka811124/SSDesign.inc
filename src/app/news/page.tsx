import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { formatDate, news } from "@/data/news";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/news", "お知らせ", "SPEED STICK DESIGNSのお知らせ一覧。内装デザイン、看板デザインの制作実績を掲載しています。");

export default function NewsPage() {
  const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];
  return (
    <>
      <div className="site-container pb-section pt-6">
        <Crumbs current="お知らせ" />
        <h1 className="mt-8 text-title font-bold leading-[1.15] tracking-[-0.03em]">お知らせ</h1>
        {years.map((y) => (
          <section key={y} aria-labelledby={`y${y}`} className="mt-12 grid gap-6 lg:grid-cols-[1fr_2.6fr] lg:gap-16">
            <h2 id={`y${y}`} className="self-start font-en text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none tracking-[-0.04em] text-blue lg:sticky lg:top-28">{y}</h2>
            <ul className="border-t-2 border-ink">
              {news.filter((n) => n.date.startsWith(y)).map((n) => (
                <li key={n.slug} className="border-b border-line">
                  <Link href={`/news/${n.slug}`} className="group grid grid-cols-[1fr_6rem] items-center gap-5 sweep relative overflow-hidden py-4 [--sweep:var(--color-ice)] md:grid-cols-[6rem_8rem_1fr_9rem]">
                    <time dateTime={n.date} className="relative font-en font-semibold max-md:col-start-1">{formatDate(n.date).slice(5)}</time>
                    <span className="relative text-sm text-text-sub max-md:col-start-1">{n.category}</span>
                    <span className="relative text-lg font-bold transition-[color,translate] duration-500 ease-out-soft group-hover:translate-x-3 group-hover:text-blue max-md:col-start-1">{n.title}</span>
                    <Image src={n.images[0]} alt="" width={216} height={144} sizes="9rem" className="relative aspect-[3/2] w-full object-cover max-md:col-start-2 max-md:row-span-3 max-md:row-start-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ContactBand />
    </>
  );
}
