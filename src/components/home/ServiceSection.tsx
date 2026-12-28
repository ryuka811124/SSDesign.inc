import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Wipe } from "@/components/ui/Wipe";
import { services } from "@/data/services";
import { BannerTitle } from "./BannerTitle";

export function ServiceSection() {
  return (
    <section id="services" aria-labelledby="service-title" className="py-section">
      <BannerTitle id="service-title" en="SERVICE" ja="サービス" image="/images/interior/tomahawk-1.jpg" alt="内装デザインを手がけたトマホークの室内" />
      <div className="site-container mt-14 md:mt-20">
        <h3 className="text-heading font-bold leading-snug">あらゆる分野のデザインを形に</h3>
        <p className="mt-5 max-w-[42em] text-mist">
          DTP・WEBデザインや映像制作やシステム構築、内装デザインまで、専門スタッフが個々に担当し、お客様のニーズに合わせてさまざまな制作をワンストップでおこなっております。
        </p>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <li key={s.slug} className={i < 2 ? "lg:col-span-3" : i === 4 ? "sm:col-span-2" : "lg:col-span-2"}>
              <Link href={`/${s.slug}`} className="group block">
                <Wipe className={`aspect-[16/9] ${i === 4 ? "sm:max-lg:aspect-[21/9]" : ""}`}>
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes={i < 2 ? "(min-width: 640px) 48vw, 92vw" : "(min-width: 1024px) 32vw, 92vw"}
                    className={`transition-transform duration-500 group-hover:scale-[1.03] ${s.fit === "contain" ? "bg-white object-contain p-4" : "object-cover"}`}
                  />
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
