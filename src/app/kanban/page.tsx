import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { WorkFacts } from "@/components/works/WorkFacts";
import { Crumbs } from "@/components/ui/Crumbs";
import { Wipe } from "@/components/ui/Wipe";
import { signWorks } from "@/data/works";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/kanban", "看板", "飲食店、民泊運営代行会社、買取専門店など、SPEED STICK DESIGNSが制作した看板の実績をご紹介します。");

export default function SignPage() {
  return (
    <>
      <div className="on-dark overflow-hidden bg-navy text-white">
        <div className="site-container pt-6"><Crumbs current="看板" /></div>
        <div className="flex gap-6 pl-gutter pt-8 md:gap-14">
          <h1 className="shrink-0 text-[clamp(4rem,13vw,12rem)] font-bold leading-none [writing-mode:vertical-rl]">看板</h1>
          <div className="relative min-h-[60vw] flex-1 md:min-h-[42vw]">
            <Image src={signWorks[0].image} alt={signWorks[0].alt} fill loading="eager" sizes="80vw" className="object-cover" />
          </div>
        </div>
        <div className="site-container pt-6 md:pl-[calc(var(--spacing-gutter)+13vw+3.5rem)]"><WorkFacts work={signWorks[0]} dark /></div>
        <ul className="py-section">
          {signWorks.slice(1).map((w, i) => (
            <li key={w.client} className={`grid items-end gap-6 pb-16 last:pb-0 md:gap-12 ${i ? "md:grid-cols-[1.4fr_1fr]" : "md:grid-cols-[1fr_1.4fr]"}`}>
              <Wipe className={`aspect-[4/3] ${i ? "" : "md:order-2"}`}>
                <Image src={w.image} alt={w.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
              </Wipe>
              <div className={`px-gutter ${i ? "md:pl-0" : "md:pr-0"}`}><WorkFacts work={w} dark /></div>
            </li>
          ))}
        </ul>
      </div>
      <ContactBand />
    </>
  );
}
