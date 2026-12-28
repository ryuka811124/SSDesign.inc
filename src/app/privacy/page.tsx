import { Button } from "@/components/ui/Button";
import { Crumbs } from "@/components/ui/Crumbs";
import { privacy, privacyIntro } from "@/data/privacy";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/privacy", "プライバシーポリシー", "株式会社SPEED STICK DESIGNSのプライバシーポリシー（個人情報の取り扱いについて）。");

export default function PrivacyPage() {
  return (
    <div className="site-container pb-section pt-6">
      <Crumbs current="プライバシーポリシー" />
      <h1 className="mt-8 text-[clamp(1.75rem,4.5vw,3.5rem)] font-bold leading-snug">プライバシーポリシー</h1>
      <p className="mt-5 max-w-[46em]">{privacyIntro}</p>
      <div className="mt-12 grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
        <nav aria-label="目次" className="hidden self-start lg:sticky lg:top-28 lg:block">
          <ol>
            {privacy.map((s, i) => (
              <li key={s.title}><a href={`#p${i + 1}`} className="flex gap-3 py-1.5 text-sm leading-relaxed hover:text-blue"><span className="w-5 shrink-0 font-en">{i + 1}</span>{s.title}</a></li>
            ))}
          </ol>
        </nav>
        <div className="max-w-[46em]">
          {privacy.map((s, i) => (
            <section key={s.title} id={`p${i + 1}`} className="border-t border-line py-7 first:border-t-0 first:pt-0">
              <h2 className="text-lg font-bold">{i + 1}. {s.title}</h2>
              {s.body.map((p) => <p key={p} className="mt-2">{p}</p>)}
              {s.list && <ol className="mt-3 list-decimal space-y-1 pl-6">{s.list.map((l) => <li key={l}>{l}</li>)}</ol>}
            </section>
          ))}
          <Button href="/contact">お問い合わせ</Button>
        </div>
      </div>
    </div>
  );
}
