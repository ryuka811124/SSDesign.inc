import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { WorkFacts } from "@/components/works/WorkFacts";
import { Crumbs } from "@/components/ui/Crumbs";
import { printWorks } from "@/data/works";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/tirasi", "チラシ・ステッカー", "チラシ、メニュー表など、SPEED STICK DESIGNSが制作した印刷物の実績をご紹介します。");

/** Prints hang on one line: two posters and the wider menu, all at the same height. */
export default function PrintPage() {
  return (
    <>
      <div className="bg-sky">
        <div className="site-container pb-section pt-6">
          <Crumbs current="チラシ・ステッカー" />
          <h1 className="mt-6 text-[clamp(2.25rem,6.4vw,6rem)] font-bold leading-[1.1] tracking-[-0.04em]">
            チラシ・<wbr />ステッカー
          </h1>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[7fr_7fr_13.5fr] lg:gap-12">
            {printWorks.map((w, i) => (
              <li key={w.image} className={i === 2 ? "sm:max-lg:col-span-2" : ""}>
                <div className={`relative overflow-hidden ${i === 2 ? "aspect-[3/2] lg:aspect-[13.5/9]" : "aspect-[7/9] max-sm:max-w-72"}`}>
                  <Image src={w.image} alt={w.alt} fill loading="eager" sizes={i === 2 ? "(min-width: 1024px) 45vw, 92vw" : "(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 18rem"} className="object-cover" />
                </div>
                <div className="mt-5"><WorkFacts work={w} /></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ContactBand />
    </>
  );
}
