import Link from "next/link";
import { mapSrc } from "@/data/company";
import { services } from "@/data/services";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

const pages = [
  ["/", "トップ"],
  ["/service", "サービス"],
  ["/company", "会社概要"],
  ["/news", "お知らせ"],
  ["/contact", "お問い合わせ"],
  ["/login", "マイページ"],
  ["/mypage", "マイページの使い方"],
  ["/privacy", "プライバシーポリシー"],
];

export function Footer() {
  return (
    <footer className="on-dark relative z-10 bg-navy text-white">
      <div className="site-container grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <Logo />
          <h2 className="mt-8 font-en text-lg font-bold">SAPPORO OFFICE</h2>
          <address className="mt-1 not-italic text-mist">北海道札幌市厚別区南6丁目14番3号</address>
          <iframe src={mapSrc} title="札幌オフィスの地図" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-6 h-56 w-full border-0" />
        </div>
        <FooterList title="事業内容" links={services.map((s) => [`/${s.slug}`, s.ja])} />
        <FooterList title="サイトマップ" links={pages} />
      </div>
      <p className="border-t border-line-dark py-6 text-center font-en text-xs text-mist">© 2026 {site.name}</p>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: string[][] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-bold text-aqua">{title}</h2>
      <ul className="mt-3">
        {links.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="link-line inline-flex min-h-11 items-center transition-colors hover:text-aqua">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
