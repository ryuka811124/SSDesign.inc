import Image from "next/image";
import { Check } from "lucide-react";
import { ContactBand } from "@/components/layout/ContactBand";
import { Crumbs } from "@/components/ui/Crumbs";
import { systems } from "@/data/works";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/system", "システム構築", "ヤフオク出品ソフト「SOTODASHIくん」、勤怠・給与管理ソフト「OTEATEKUN」をご紹介します。");

export default function SystemPage() {
  return (
    <>
      <div className="site-container pb-12 pt-6">
        <Crumbs current="システム構築" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <h1 className="text-title font-bold leading-[1.15] tracking-[-0.03em]">システム構築</h1>
          <nav aria-label="製品" className="flex flex-wrap gap-x-8">
            {systems.map((s, i) => (
              <a key={s.name} href={`#product-${i + 1}`} className="inline-flex min-h-11 items-center border-b-2 border-blue font-bold hover:text-blue">{s.name}</a>
            ))}
          </nav>
        </div>
      </div>
      {systems.map((s, i) => (
        <section key={s.name} id={`product-${i + 1}`} aria-labelledby={`product-${i + 1}-title`} className={i ? "bg-ice" : "bg-blue text-white"}>
          <div className="site-container grid gap-10 py-section lg:grid-cols-[24rem_1fr] lg:gap-20">
            <div className="w-full max-w-[24rem] self-start bg-white p-6 lg:sticky lg:top-28">
              <Image src={s.image} alt={`${s.name}のパソコンとタブレットの画面`} width={692} height={670} sizes="(min-width: 432px) 21rem, 80vw" className="w-full" />
            </div>
            <div>
              <h2 id={`product-${i + 1}-title`} className="text-[clamp(1.875rem,4vw,3.5rem)] font-bold leading-tight tracking-[-0.02em]">{s.name}</h2>
              <p className="mt-4 text-lead font-bold leading-relaxed">{s.lead}</p>
              <ul className="mt-8 border-t border-current/30">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 border-b border-current/30 py-3.5 font-bold"><Check aria-hidden className="size-5" strokeWidth={2.5} />{f}</li>
                ))}
              </ul>
              <div className="mt-8 space-y-4">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          </div>
        </section>
      ))}
      <ContactBand />
    </>
  );
}
