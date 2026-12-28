import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { WorkFacts } from "@/components/works/WorkFacts";
import { Crumbs } from "@/components/ui/Crumbs";
import { Stroke } from "@/components/ui/Stroke";
import { webWorks } from "@/data/works";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/web", "WEBデザイン", "買取専門店、飲食店、民泊運営代行会社など、SPEED STICK DESIGNSが制作したホームページの実績をご紹介します。");

export default function WebPage() {
  const [first, ...rest] = webWorks;
  return (
    <>
      <div className="site-container pt-6">
        <Crumbs current="WEBデザイン" />
        <div className="grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.3fr] lg:py-16">
          <div>
            <div className="relative -ml-2 inline-flex h-24 w-full max-w-[30rem] items-center text-white md:h-32">
              <Stroke brush={1} />
              <h1 className="relative pl-[11%] text-[clamp(1.75rem,2.7vw,2.5rem)] font-bold leading-none">WEBデザイン</h1>
            </div>
            <div className="mt-10"><WorkFacts work={first} /></div>
          </div>
          <Image src={first.image} alt={first.alt} width={619} height={549} loading="eager" sizes="(min-width: 1024px) 50vw, 92vw" className="w-full max-w-[44rem] justify-self-end" />
        </div>
      </div>
      <ul className="site-container grid gap-x-[8%] gap-y-16 pb-section md:grid-cols-2">
        {rest.map((w, i) => (
          <li key={w.client} className={i % 2 ? "md:translate-y-24" : ""}>
            <Image src={w.image} alt={w.alt} width={619} height={549} sizes="(min-width: 768px) 44vw, 92vw" className="w-full" />
            <div className="mt-5 border-l-4 border-blue pl-5"><WorkFacts work={w} /></div>
          </li>
        ))}
      </ul>
      <div className="hidden h-24 md:block" />
      <ContactBand />
    </>
  );
}
