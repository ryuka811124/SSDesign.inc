import Image from "next/image";
import Link from "next/link";
import { HoverVeil } from "@/components/ui/HoverVeil";
import { Wipe } from "@/components/ui/Wipe";

const picks = [
  { href: "/interior/ams-tower", image: "/images/interior/ams-tower-5.jpg", title: "AMS TOWER", meta: "内装デザイン" },
  { href: "/tirasi", image: "/images/works/beast-flyer.jpg", title: "ビースト様", meta: "チラシ／制作期間 1ヶ月" },
  { href: "/kanban", image: "/images/works/break-out-sign.jpg", title: "ブレークアウト様", meta: "看板／制作期間 1ヶ月", position: "object-left" },
  { href: "/interior/kulabel", image: "/images/interior/kulabel-1.jpg", title: "KuLaBel", meta: "看板デザイン・撮影" },
];

export function WorksSection() {
  return (
    <section aria-labelledby="works-title" className="bg-white py-section text-ink">
      <div className="site-container">
        <h2 id="works-title" className="flex flex-wrap items-baseline gap-x-5">
          <span className="font-en text-title font-extrabold leading-none tracking-[-0.03em]">WORKS</span>
          <span className="font-bold">制作実績</span>
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4 lg:gap-x-8">
          {picks.map((w) => (
            <li key={w.href}>
              <Link href={w.href} className="group block">
                <Wipe className="aspect-square">
                  <Image src={w.image} alt="" fill sizes="(min-width: 1024px) 40vw, 80vw" className={`zoom object-cover ${w.position ?? ""}`} />
                  <HoverVeil />
                </Wipe>
                <span className="mt-3 block">
                  <span className="block text-lg font-bold leading-snug group-hover:text-blue">{w.title}</span>
                  <span className="mt-1 block text-sm text-text-sub">{w.meta}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
