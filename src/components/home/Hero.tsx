import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SlideIn } from "@/components/ui/SlideIn";
import { HeroDrawing } from "./HeroDrawing";
import figure from "../../../public/images/hero/hero-main.png";

/**
 * Phone: heading, figure, copy, stacked in that order.
 * Tablet and up: the figure leaves the flow and stands on the right, over the plane's edge.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden md:h-[clamp(37.5rem,100svh,72vw)]"
    >
      <div className="relative mx-auto flex h-full max-w-[100rem] flex-col pt-22 md:justify-center md:px-gutter md:pt-16">
        <SlideIn y={18} className="relative z-10 px-gutter md:px-0">
          <h1
            id="hero-title"
            className="font-en text-display font-extrabold leading-[1.02] tracking-[-0.035em] md:text-display-wide"
          >
            SPEED STICK
            <br />
            DESIGNS <span className="font-bold">inc.</span>
          </h1>
          <p className="mt-4 font-en text-[clamp(0.9375rem,4.2vw,1.25rem)] font-medium tracking-[0.12em] md:mt-6 md:text-[clamp(0.9375rem,1.55vw,1.625rem)]">
            IDEAS INTO REALITY.
          </p>
        </SlideIn>

        <div className="relative mt-5 h-[min(80vw,34rem)] md:absolute md:inset-0 md:mt-0 md:h-auto">
          <div className="absolute inset-y-0 left-[24%] right-0 overflow-hidden bg-pale md:left-[59%] md:right-[-50vw]">
            <HeroDrawing className="absolute inset-y-0 left-0 h-full w-full overflow-visible md:w-[42rem]" />
          </div>
          <SlideIn
            x={28}
            className="absolute bottom-0 left-1/2 h-full -translate-x-1/2 md:left-auto md:right-0 md:h-[min(88%,56vw)] md:translate-x-0 xl:right-[2%]"
          >
            <Image
              src={figure}
              alt="手のひらを差し出して微笑む、黒いジャケットの女性"
              preload
              sizes="(min-width: 768px) 54vw, 76vw"
              className="h-full w-auto max-w-none"
            />
          </SlideIn>
        </div>

        <SlideIn y={18} delay={0.08} className="relative z-10 px-gutter pb-14 pt-8 md:px-0 md:pb-0 md:pt-7">
          <p className="text-lead font-bold leading-[1.75]">
            あらゆるクリエイティブをつなぎ、
            <br />
            想いをカタチに。
          </p>
          <p className="mt-3 max-w-[34em] text-sm leading-[1.95] text-text-sub md:max-w-[min(38vw,27rem)]">
            WEB・グラフィック・サイン・システム・空間デザインまで。
            <span className="md:hidden lg:inline">
              多彩な専門性を掛け合わせ、企画からカタチにするまでワンストップでサポートします。
            </span>
          </p>
          <div className="mt-7 flex flex-col gap-3 md:max-w-60 lg:max-w-none lg:flex-row">
            <Button href="#services" className="lg:min-w-52">サービスを見る</Button>
            <Button href="/contact" variant="outline" className="lg:min-w-52">お問い合わせ</Button>
          </div>
        </SlideIn>

        <a
          href="#services"
          className="absolute bottom-0 left-gutter z-10 hidden min-h-14 items-center gap-4 font-en text-xs font-semibold lg:[@media(min-height:720px)]:inline-flex"
        >
          SCROLL
          <span aria-hidden className="relative h-px w-16 overflow-hidden bg-steel">
            <span className="scroll-tick absolute inset-0 -translate-x-full bg-ink" />
          </span>
        </a>
      </div>
    </section>
  );
}
