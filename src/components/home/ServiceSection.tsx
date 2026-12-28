import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverVeil } from "@/components/ui/HoverVeil";
import { Wipe } from "@/components/ui/Wipe";
import { services } from "@/data/services";
import { BannerTitle } from "./BannerTitle";

export function ServiceSection() {
  return (
    <section id="services" aria-labelledby="service-title" className="py-section">
      <BannerTitle id="service-title" en="SERVICE" ja="サービス" image="/images/interior/tomahawk-1.jpg" alt="内装デザインを手がけたトマホークの室内" />
      <div className="site-container mt-14 md:mt-20">
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <li className="sm:max-lg:col-span-2 lg:pr-4">
            <h3 className="text-heading font-bold leading-snug">あらゆる分野のデザインを形に</h3>
            <p className="mt-5 text-[0.9375rem] text-mist">
              DTP・WEBデザインや映像制作やシステム構築、内装デザインまで、専門スタッフが個々に担当し、お客様のニーズに合わせてさまざまな制作をワンストップでおこなっております。
            </p>
          </li>
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} className="group block">
                <Wipe className="aspect-[16/10]">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
                    className={`zoom ${s.fit === "contain" ? "bg-white object-contain p-4" : "object-cover"}`}
                  />
                  <HoverVeil />
                </Wipe>
                <span className="mt-4 flex items-center justify-between gap-4">
                  <span>
                    <span className="block text-lg font-bold leading-snug">{s.ja}</span>
                    <span className="font-en text-xs font-semibold text-aqua">{s.en}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 text-aqua transition-transform group-hover:translate-x-1.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
