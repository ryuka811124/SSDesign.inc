import Image from "next/image";
import { ContactBand } from "@/components/layout/ContactBand";
import { WorkFacts } from "@/components/works/WorkFacts";
import { Crumbs } from "@/components/ui/Crumbs";
import { Wipe } from "@/components/ui/Wipe";
import { signWorks } from "@/data/works";
import { pageMeta } from "@/lib/page";

export const metadata = pageMeta("/kanban", "看板", "飲食店、民泊運営代行会社、買取専門店など、SPEED STICK DESIGNSが制作した看板の実績をご紹介します。");

const steps = ["", "lg:mt-20", "lg:mt-40"];

export default function SignPage() {
  return (
    <>
      <div className="on-dark bg-navy pb-section text-white">
        <div className="site-container pt-6">
          <Crumbs current="看板" />
          <div className="mt-8 grid gap-10 md:grid-cols-[auto_1fr] md:gap-14">
            <h1 className="text-[clamp(3rem,8vw,7.5rem)] font-bold leading-none md:[writing-mode:vertical-rl]">看板</h1>
            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {signWorks.map((w, i) => (
                <li key={w.image} className={steps[i]}>
                  <Wipe className="aspect-[4/3]">
                    <Image src={w.image} alt={w.alt} fill sizes="(min-width: 1024px) 26vw, (min-width: 640px) 40vw, 92vw" className="object-cover" />
                  </Wipe>
                  <div className="mt-5"><WorkFacts work={w} dark /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <ContactBand />
    </>
  );
}
