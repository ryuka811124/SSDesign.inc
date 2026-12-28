import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { Crumbs } from "@/components/ui/Crumbs";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/contact", "お問い合わせ", "WEBデザイン、チラシ、看板、システム構築、内装デザインのご相談はSPEED STICK DESIGNSのお問い合わせフォームから。");

export default function ContactPage() {
  return (
    <div className="lg:grid lg:grid-cols-[2fr_3fr]">
      <div className="on-dark bg-blue text-white">
        <div className="px-gutter pb-14 pt-6 lg:sticky lg:top-20 lg:pb-24">
          <Crumbs current="お問い合わせ" />
          <h1 className="mt-8 text-[clamp(2rem,4vw,3.75rem)] font-bold leading-[1.25]">お問い合わせ</h1>
          <p className="mt-6">はじめてお問い合わせする方も、まずはスピードスティックデザインまでお気軽にご相談ください。</p>
          <p className="mt-2">ご予算に合わせて様々な角度からご提案させていただきます。</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 lg:block">
            <Image src="/images/brand/speed-stick-logo.svg" alt="SPEED STICK DESIGNSのロゴ" width={486} height={470} loading="eager" className="h-auto w-[clamp(11rem,34svh,20rem)]" />
            <div className="lg:mt-6">
              <h2 className="font-en text-lg font-bold">SAPPORO OFFICE</h2>
              <address className="not-italic">北海道札幌市厚別区南6丁目14番3号</address>
            </div>
          </div>
          <p className="mt-8 border-t border-white/40 pt-6 text-sm">マイページのユーザー名・パスワードをお忘れの方も、こちらからお問い合わせください。</p>
        </div>
      </div>
      <div className="relative overflow-hidden px-gutter py-14 lg:py-20 xl:pr-[8vw]"><ContactForm /></div>
    </div>
  );
}
