import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { WorkFacts } from "@/components/works/WorkFacts";
import { Crumbs } from "@/components/ui/Crumbs";
import { printWorks } from "@/data/works";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/tirasi", "チラシ・ステッカー", "チラシ、メニュー表など、SPEED STICK DESIGNSが制作した印刷物の実績をご紹介します。");

export default function PrintPage() {
  const [beast, buyers, menu] = printWorks;
  return (
    <>
      <div className="bg-sky">
        <div className="site-container pb-16 pt-6 md:pb-24">
          <Crumbs current="チラシ・ステッカー" />
          <h1 className="mt-6 text-[clamp(2.25rem,8vw,7.5rem)] font-bold leading-[1.1] tracking-[-0.04em]">
            チラシ・<wbr />ステッカー
          </h1>
          <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.15fr_1fr] lg:gap-x-20">
            <Poster work={beast} />
            <div className="md:pt-32"><Poster work={buyers} /></div>
          </div>
        </div>
      </div>
      <div className="site-container grid items-center gap-8 py-section lg:grid-cols-[2fr_1fr] lg:gap-14">
        <Image src={menu.image} alt={menu.alt} width={1024} height={683} sizes="(min-width: 1024px) 62vw, 92vw" className="w-full" />
        <WorkFacts work={menu} />
      </div>
      <ContactBand />
    </>
  );
}

/** One print, shown at poster proportions. */
function Poster({ work }: { work: (typeof printWorks)[number] }) {
  return (
    <div>
      <div className="relative aspect-[7/9] overflow-hidden">
        <Image src={work.image} alt={work.alt} fill loading="eager" sizes="(min-width: 768px) 48vw, 92vw" className="object-cover" />
      </div>
      <div className="mt-5"><WorkFacts work={work} /></div>
    </div>
  );
}
