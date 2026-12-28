import { Check, ChevronDown } from "lucide-react";
import { ContactBand } from "@/components/layout/ContactBand";
import { Button } from "@/components/ui/Button";
import { Crumbs } from "@/components/ui/Crumbs";
import { sample, steps } from "@/data/mypage";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/mypage", "マイページの使い方", "ご依頼の進み具合、お見積り、予定納期、打ち合わせの内容を確認できるマイページの見本をご紹介します。");

export default function MyPageGuide() {
  return (
    <>
      <div className="site-container pb-14 pt-6 md:pb-20">
        <Crumbs trail={[["/login", "マイページ"]]} current="使い方" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2rem,5vw,4.75rem)] font-bold leading-[1.2] tracking-[-0.03em]">マイページの使い方</h1>
          <div>
            <p>ご依頼の進み具合、お見積り、予定納期、打ち合わせの内容を、ひとつの画面で確認できます。下の画面は見本です。</p>
            <Button href="/login" className="mt-6 min-w-60">ログイン画面へ</Button>
          </div>
        </div>
      </div>

      <section aria-labelledby="sample-status">
        <div className="on-dark bg-navy pb-32 pt-10 text-white md:pb-40 md:pt-14">
          <div className="site-container">
            <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist">
              <span className="-skew-x-[17deg] bg-aqua px-4 leading-7 text-ink"><span className="block skew-x-[17deg] font-bold">見本</span></span>
              <span>{sample.client}よりデザインのご依頼</span>
              <span className="font-en">ID {sample.id}</span>
            </p>
            <h2 id="sample-status" className="mt-5 text-[clamp(1.75rem,4vw,3.5rem)] font-bold leading-tight tracking-[-0.02em]">{sample.status}</h2>
            <ol aria-label="進み具合" className="mt-10 grid grid-cols-2 gap-x-2 gap-y-6 md:mt-14 md:grid-cols-4">
              {steps.map((s, i) => {
                const done = i < sample.current;
                const now = i === sample.current;
                return (
                  <li key={s} aria-current={now ? "step" : undefined}>
                    <span aria-hidden className={`block h-3 -skew-x-[17deg] ${now ? "progress-now" : done ? "bg-aqua" : "bg-line-dark"}`} />
                    <span className={`mt-4 flex items-center gap-2 ${now ? "text-lg font-bold" : "text-mist"}`}>
                      <span className="font-en text-sm font-bold">{i + 1}</span>
                      {s}
                      {done && <Check aria-label="完了" className="size-4 text-aqua" strokeWidth={2.5} />}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="flow-root pb-section">
          <div className="site-container">
            <div className="relative -mt-20 bg-ice px-6 py-9 sm:px-10 md:-mt-24 md:py-12 lg:px-14">
              <h3 className="text-lead font-bold">{sample.title}</h3>
              <dl className="mt-7 grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-0">
                <div>
                  <dt className="text-sm text-text-sub">お見積合計金額（税込み）</dt>
                  <dd className="mt-2 text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-none tracking-[-0.03em]">
                    <span className="mr-1 text-[0.5em]">¥</span><span className="font-en tabular-nums">{sample.total}</span>
                  </dd>
                </div>
                <div className="md:border-l md:border-ink/15 md:pl-12">
                  <dt className="text-sm text-text-sub">予定納期</dt>
                  <dd className="mt-2 leading-none">
                    <time dateTime={sample.due.iso} className="flex flex-wrap items-baseline gap-x-3 font-bold">
                      <span>{sample.due.year}</span>
                      <span className="text-[clamp(2.5rem,6vw,5rem)] tracking-[-0.03em]">{sample.due.day}</span>
                    </time>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <h3 className="text-heading font-bold">詳細</h3>
                <dl className="mt-5 border-t-2 border-ink">
                  {sample.items.map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-5">
                      <dt>{k}</dt>
                      <dd className="shrink-0 font-bold tabular-nums">{v}円</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between gap-6 py-5 text-lg font-bold">
                    <dt>合計</dt>
                    <dd className="tabular-nums">{sample.total}円</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3 className="text-heading font-bold">チャット</h3>
                <div className="mt-5 border-t-2 border-ink">
                  {sample.topics.map((t, i) => (
                    <details key={t.title} name="topic" open={i === 0} className="topic group border-b border-ink/15">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-3 font-bold transition-colors hover:text-blue">
                        {t.title}
                        <ChevronDown aria-hidden className="size-5 shrink-0 text-blue transition-transform duration-500 group-open:rotate-180" strokeWidth={1.75} />
                      </summary>
                      <p className="mb-6 border-l-[3px] border-aqua bg-ice px-6 py-4">{t.body}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
