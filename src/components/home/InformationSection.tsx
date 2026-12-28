import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HoverVeil } from "@/components/ui/HoverVeil";
import { Wipe } from "@/components/ui/Wipe";
import { formatDate, news } from "@/data/news";

export function InformationSection() {
  return (
    <section aria-labelledby="info-title" className="pb-section">
      <div className="site-container">
        <h2 id="info-title">
          <span className="block font-bold">お知らせ</span>
          <span className="font-en text-[clamp(2rem,1rem+5vw,5.5rem)] font-extrabold leading-tight tracking-[-0.02em]">INFORMATION</span>
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {news.slice(0, 3).map((n) => (
            <li key={n.slug}>
              <Link href={`/news/${n.slug}`} className="group block">
                <Wipe className="aspect-[3/2]">
                  <Image src={n.images[0]} alt="" fill sizes="(min-width: 768px) 31vw, 92vw" className="zoom object-cover" />
                  <HoverVeil />
                </Wipe>
                <time dateTime={n.date} className="mt-4 block font-en text-sm font-semibold text-aqua">{formatDate(n.date)}</time>
                <span className="font-bold">[{n.category}] {n.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12"><Button href="/news" variant="light" size="lg">お知らせ一覧</Button></div>
      </div>
    </section>
  );
}
