import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { companyFacts, mapSrc } from "@/data/company";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/company", "会社概要", "株式会社SPEED STICK DESIGNSの会社概要と所在地。北海道札幌市厚別区南6丁目14番3号。");

export default function CompanyPage() {
  return (
    <>
      <div className="bg-ice">
        <div className="site-container pb-32 pt-6 md:pb-48">
          <Crumbs current="会社概要" />
          <h1 className="mt-8 text-title font-bold leading-[1.15] tracking-[-0.03em]">会社概要</h1>
          <p className="mt-6 max-w-[36em] text-lead font-bold leading-[1.8]">
            お客様と一緒に、さまざまな視点から考え、ゼロから形にしていく。その積み重ねが、私たちの考えるデザインです。
          </p>
          <p lang="en" className="mt-6 max-w-[46rem] font-en text-[0.9375rem] leading-[1.8] text-text-sub">
            We work together with our clients to think about various perspectives, such as how to express and communicate their ideas, and how to develop them, in order to “increase results.” Together with our clients, we think about these issues from various perspectives, and take shape from scratch. This process of accumulation is what we call “design as we see it.”
          </p>
        </div>
      </div>
      <div className="site-container -mt-20 md:-mt-32">
        <Image src="/images/interior/otaru-aioicho-2.jpg" alt="内装デザインを手がけた小樽相生町のラウンジ" width={1024} height={681} loading="eager" sizes="(min-width: 1024px) 60rem, 92vw" className="ml-auto aspect-[21/9] w-full max-w-[60rem] object-cover" />
        <dl className="mt-12 md:mt-20">
          {companyFacts.map(([k, v]) => (
            <div key={k} className="grid gap-x-10 border-t border-line py-7 last:border-b md:grid-cols-[1fr_3fr]">
              <dt className="font-bold text-blue">{k}</dt>
              <dd className="text-lead font-bold leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section aria-labelledby="access" className="mt-section">
        <h2 id="access" className="site-container pb-6 text-heading font-bold">アクセス</h2>
        <iframe src={mapSrc} title="株式会社SPEED STICK DESIGNSの地図" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[clamp(20rem,55vh,34rem)] w-full border-0" />
      </section>
      <ContactBand />
    </>
  );
}
