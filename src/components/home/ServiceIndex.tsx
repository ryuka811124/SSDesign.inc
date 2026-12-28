import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

/** Text-only index, the target of the hero CTA. Stage 4 replaces it with the full Services section. */
export function ServiceIndex() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-section">
      <div className="site-container grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 id="services-title" className="text-heading font-bold leading-[1.45]">
            あらゆる分野の
            <br />
            デザインを形に。
          </h2>
          <p className="mt-6 max-w-[30em] text-[0.9375rem] text-text-sub">
            DTP・WEBデザイン、映像制作、システム構築、内装デザインまで。専門スタッフがそれぞれの領域を担当し、お客様のニーズに合わせてさまざまな制作をワンストップで行います。
          </p>
        </div>
        <ul className="border-t border-ink">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/${s.slug}`}
                className="group grid min-h-22 grid-cols-[2.5rem_1fr_auto] items-center gap-2 py-4 transition-colors hover:bg-pale"
              >
                <span className="font-en text-sm text-text-sub">{s.number}</span>
                <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:pr-8">
                  <span className="font-en text-[clamp(1.0625rem,1.8vw,1.5rem)] font-bold leading-tight">{s.en}</span>
                  <span className="text-sm">{s.ja}</span>
                </span>
                <ArrowRight aria-hidden className="mr-3 size-5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
