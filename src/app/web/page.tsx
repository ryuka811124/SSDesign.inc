import { ContactBand } from "@/components/layout/ContactBand";
import { SiteLink } from "@/components/works/SiteLink";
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
        <div className="grid items-center gap-10 py-8 lg:grid-cols-[1fr_24rem_1fr] lg:gap-12 lg:py-14">
          <div className="relative -ml-2 inline-flex h-24 w-full max-w-[28rem] items-center text-white md:h-28">
            <Stroke brush={1} />
            <h1 className="relative pl-[11%] text-[clamp(1.75rem,2.2vw,2.125rem)] font-bold leading-none">WEBデザイン</h1>
          </div>
          <div className="max-w-[24rem]"><SiteLink work={first} eager /></div>
          <WorkFacts work={first} />
        </div>
      </div>
      <div className="border-b border-line bg-ice">
        <ul className="site-container grid gap-x-12 gap-y-16 py-section sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((w) => (
            <li key={w.client} className="flex flex-col bg-white p-6 md:p-7">
              <SiteLink work={w} />
              <div className="mt-auto border-t border-line pt-4"><WorkFacts work={w} /></div>
            </li>
          ))}
        </ul>
      </div>
      <ContactBand />
    </>
  );
}
