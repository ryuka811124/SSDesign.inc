import { StrokeLink } from "@/components/ui/StrokeLink";
import { companyFacts } from "@/data/company";
import { BannerTitle } from "./BannerTitle";

export function CompanySection() {
  return (
    <section aria-labelledby="company-title" className="py-section">
      <BannerTitle id="company-title" en="COMPANY" ja="会社概要" side="right" image="/images/interior/otaru-aioicho-1.jpg" alt="内装デザインを手がけた小樽相生町の室内" />
      <div className="site-container mt-14 grid gap-12 md:mt-20 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <h3 className="text-heading font-bold leading-snug">アイデアを、可能性に変える。</h3>
          <p className="mt-5 text-mist">
            想いをどう表現し、どう伝え、どう広げていくか。「成果を上げる」ために、お客様と一緒にさまざまな視点から考え、ゼロから形にしていきます。その積み重ねが、私たちの考えるデザインです。
          </p>
        </div>
        <div>
          <dl className="border-t border-line-dark">
            {companyFacts.map(([k, v]) => (
              <div key={k} className="grid gap-x-6 border-b border-line-dark py-5 sm:grid-cols-[7rem_1fr]">
                <dt className="font-bold text-aqua">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10"><StrokeLink href="/company" brush={2}>会社概要を見る</StrokeLink></div>
        </div>
      </div>
    </section>
  );
}
