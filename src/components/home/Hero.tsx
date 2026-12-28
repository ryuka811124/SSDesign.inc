import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SlideIn } from "@/components/ui/SlideIn";
import { services } from "@/data/services";
import { LivingFigure } from "./LivingFigure";
import { ServiceShape } from "./ServiceShape";
import { VideoBackdrop } from "./VideoBackdrop";

const looks = [
  { color: "#0b6bff", brush: 1, text: "text-white" },
  { color: "#12b5ff", brush: 2, text: "text-ink" },
  { color: "#0a4fe0", brush: 3, text: "text-white" },
  { color: "#35cbff", brush: 4, text: "text-ink" },
  { color: "#0b6bff", brush: 5, text: "text-white" },
];

/**
 * First view: she presents the five services. Each lower shape starts further left,
 * so the slanted starts line up into one long diagonal.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="fv-title"
      className="relative overflow-hidden border-b-2 border-blue pt-16 lg:h-[clamp(40rem,100svh,78vw)] lg:pt-0"
    >
      <VideoBackdrop />
      <div className="px-gutter pt-8 lg:absolute lg:inset-y-0 lg:left-[48vw] lg:right-0 lg:z-10 lg:flex lg:flex-col lg:justify-center lg:p-0 lg:pr-4 lg:pt-20">
        <h1 id="fv-title" className="text-fv font-bold leading-[1.6] lg:pl-[21%] lg:text-fv-wide">
          あらゆるクリエイティブをつなぎ、
          <br />
          想いをカタチに。
        </h1>

        <SlideIn x={-28} className="pointer-events-none relative mx-auto h-[min(74vw,28rem)] w-fit pt-3 [mask-image:linear-gradient(#000_62%,transparent_86%)] lg:hidden">
          <LivingFigure />
        </SlideIn>

        <nav aria-label="サービス" className="relative z-10 -mt-[min(10vw,3.75rem)] lg:mt-7">
          <ul className="flex flex-col gap-2 lg:gap-2.5">
            {services.map((s, i) => (
              <li
                key={s.slug}
                className="paint w-[86%] lg:w-[79%]"
                style={{ marginLeft: `calc(var(--step) * ${4 - i})`, animationDelay: `${0.15 + i * 0.1}s` }}
              >
                <Link
                  href={`/${s.slug}`}
                  className={`relative flex h-15 items-center lg:h-[clamp(3.5rem,9.4svh,5.5rem)] ${looks[i].text}`}
                >
                  <ServiceShape color={looks[i].color} brush={looks[i].brush} number={s.number} />
                  <span className="service-text relative flex w-[67%] items-center justify-between gap-3 pl-[19%]">
                    <span className="leading-tight">
                      <span className="block whitespace-nowrap text-[clamp(1rem,1.75vw,1.75rem)] font-bold">{s.ja}</span>
                      <span className="mt-0.5 block whitespace-nowrap font-en text-[0.6875rem] font-semibold lg:text-xs">{s.en}</span>
                    </span>
                    <ArrowRight aria-hidden className="hidden size-5 shrink-0 sm:block" strokeWidth={2} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col gap-3 pb-14 sm:flex-row lg:mt-7 lg:pb-0">
          <Button href="#services" variant="bright" className="sm:min-w-52">サービスを見る</Button>
          <Button href="/contact" variant="light" className="sm:min-w-52">お問い合わせ</Button>
        </div>
      </div>

      <SlideIn
        x={-36}
        className="pointer-events-none absolute bottom-0 -left-[2vw] hidden h-[min(86%,42vw)] lg:block min-[1800px]:left-0"
      >
        <LivingFigure />
      </SlideIn>
    </section>
  );
}
