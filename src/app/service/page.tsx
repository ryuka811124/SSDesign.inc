import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/service", "サービス", "WEBデザイン、チラシ・ステッカー、看板、システム構築、内装デザイン。専門スタッフがワンストップで制作します。");

const bands = ["bg-blue text-white", "bg-sky text-ink", "bg-blue-deep text-white", "bg-aqua text-ink", "bg-navy text-white"];

export default function ServicePage() {
  return (
    <>
      <div className="site-container pb-14 pt-6 md:pb-20">
        <Crumbs current="サービス" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-end">
          <h1 className="text-title font-bold leading-[1.2] tracking-[-0.02em]">サービス</h1>
          <div>
            <p className="text-lead font-bold">あらゆる分野のデザインを形に</p>
            <p className="mt-2 text-text-sub">DTP・WEBデザインや映像制作やシステム構築、内装デザインまで、専門スタッフが個々に担当し、お客様のニーズに合わせてさまざまな制作をワンストップでおこなっております。</p>
          </div>
        </div>
      </div>
      <ul className="overflow-hidden">
        {services.map((s, i) => (
          <li key={s.slug} className={bands[i]}>
            <Link href={`/${s.slug}`} className="group sweep relative grid overflow-hidden md:h-52 md:grid-cols-[1.3fr_1fr] lg:h-60">
              <span className="relative flex items-center justify-between gap-6 px-gutter py-9">
                <span className="transition-transform duration-500 ease-out-soft group-hover:translate-x-4 group-focus-visible:translate-x-4">
                  <span className="block text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-tight">{s.ja}</span>
                  <span className="font-en font-semibold">{s.en}</span>
                </span>
                <ArrowRight aria-hidden className="size-8 shrink-0 transition-transform duration-500 group-hover:translate-x-3" strokeWidth={1.75} />
              </span>
              <span className="slant relative block h-52 bg-white [--slant:5rem] md:h-full">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 768px) 44vw, 100vw" className={`zoom ${s.fit === "contain" ? "object-contain p-6" : "object-cover"}`} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ContactBand />
    </>
  );
}
