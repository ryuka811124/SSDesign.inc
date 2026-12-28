import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SlideIn } from "@/components/ui/SlideIn";
import { Stroke, type strokeTones } from "@/components/ui/Stroke";
import { services } from "@/data/services";
import { VideoBackdrop } from "./VideoBackdrop";
import woman from "../../../public/images/hero/hero-woman.png";

const looks: { tone: keyof typeof strokeTones; brush: 1 | 2 | 3 | 4 | 5; text: string }[] = [
  { tone: "blue", brush: 1, text: "text-white" },
  { tone: "sky", brush: 2, text: "text-ink" },
  { tone: "deep", brush: 3, text: "text-white" },
  { tone: "aqua", brush: 4, text: "text-ink" },
  { tone: "blue", brush: 5, text: "text-white" },
];

/**
 * First view: she presents the five services. Each lower stroke starts further left,
 * so the slanted starts line up into one long diagonal.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="fv-title"
      className="relative overflow-hidden border-b-2 border-blue lg:h-[clamp(35rem,calc(100svh-5rem),75vw)]"
    >
      <VideoBackdrop />
      <div className="px-gutter pt-8 lg:absolute lg:inset-y-0 lg:left-[48vw] lg:right-0 lg:z-10 lg:flex lg:flex-col lg:justify-center lg:p-0 lg:pr-4">
        <h1 id="fv-title" className="text-fv font-bold leading-[1.6] lg:pl-[21%] lg:text-fv-wide">
          あらゆるクリエイティブをつなぎ、
          <br />
          想いをカタチに。
        </h1>

        <SlideIn x={-28} className="pointer-events-none relative mx-auto -mt-2 h-[min(84vw,30rem)] w-fit [mask-image:linear-gradient(#000_78%,transparent)] lg:hidden">
          <Woman />
        </SlideIn>

        <nav aria-label="サービス" className="relative z-10 -mt-[min(20vw,7rem)] lg:mt-7">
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
                  <Stroke brush={looks[i].brush} tone={looks[i].tone} />
                  <span className="relative flex w-[66%] items-center justify-between gap-3 pl-[9%] lg:pl-[10%]">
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
          <Button href="#services" className="sm:min-w-52">サービスを見る</Button>
          <Button href="/contact" variant="light" className="sm:min-w-52">お問い合わせ</Button>
        </div>
      </div>

      <SlideIn
        x={-36}
        className="pointer-events-none absolute bottom-0 left-0 hidden h-[min(86%,50vw)] lg:block min-[1800px]:left-[3vw]"
      >
        <Woman />
      </SlideIn>
    </section>
  );
}

function Woman() {
  return (
    <Image
      src={woman}
      alt="手のひらでサービスを紹介する、グレーのジャケットの女性"
      loading="eager"
      sizes="(min-width: 1024px) 52vw, 88vw"
      className="h-full w-auto max-w-none"
    />
  );
}
