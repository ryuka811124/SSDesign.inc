import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LoginForm } from "@/components/mypage/LoginForm";
import { Crumbs } from "@/components/ui/Crumbs";
import { currentLoginUrl } from "@/data/navigation";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/login", "マイページ ログイン", "SPEED STICK DESIGNSにご依頼いただいたお客様専用のマイページです。");

/** The picture side leans into the form with the slant used across the site. */
export default function LoginPage() {
  return (
    <div className="grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.15fr_1fr]">
      <div className="on-dark relative isolate flex min-h-[19rem] flex-col justify-between overflow-hidden bg-navy text-white lg:-mr-24 lg:bg-transparent">
        <div className="login-photo absolute inset-0 -z-10">
          <Image src="/images/interior/otaru-aioicho-2.jpg" alt="内装デザインを手がけた小樽相生町のラウンジ" fill loading="eager" sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/45 to-navy/70" />
        </div>
        <div className="px-gutter pt-6"><Crumbs current="マイページ" /></div>
        <div className="px-gutter pb-10 lg:pb-16 lg:pr-36">
          <h1>
            <span className="block font-en text-title font-extrabold leading-none tracking-[-0.03em]">MY PAGE</span>
            <span className="mt-4 block font-bold">お客様専用マイページ</span>
          </h1>
        </div>
      </div>

      <div className="flex flex-col justify-center px-gutter py-14 lg:py-20 lg:pl-36 min-[1600px]:pr-[8vw]">
        <div className="w-full max-w-[30rem]">
          <h2 className="mb-10 text-heading font-bold leading-snug">ログイン</h2>
          <LoginForm action={process.env.MYPAGE_LOGIN_URL || undefined} currentLogin={currentLoginUrl} />
          <ul className="mt-10 border-t border-line text-[0.9375rem]">
            {[
              ["/contact", "パスワードをお忘れの方はこちら"],
              ["/mypage", "マイページの使い方を見る"],
            ].map(([href, label]) => (
              <li key={href} className="border-b border-line">
                <Link href={href} className="group flex min-h-14 items-center justify-between gap-4 font-bold transition-colors hover:text-blue">
                  {label}
                  <ArrowRight aria-hidden className="size-5 text-blue transition-transform duration-500 group-hover:translate-x-1.5" strokeWidth={1.75} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
