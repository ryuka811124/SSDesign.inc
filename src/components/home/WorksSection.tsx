import Image from "next/image";
import Link from "next/link";
import { Wipe } from "@/components/ui/Wipe";

const picks = [
  { href: "/interior/ams-tower", image: "/images/interior/ams-tower-5.jpg", title: "AMS TOWER", meta: "内装デザイン", box: "md:col-span-7 aspect-[3/2]" },
  { href: "/tirasi", image: "/images/works/beast-flyer.jpg", title: "ビースト様", meta: "チラシ／制作期間 1ヶ月", box: "md:col-span-5 aspect-[3/2] md:aspect-auto" },
  { href: "/kanban", image: "/images/works/break-out-sign.jpg", title: "ブレークアウト様", meta: "看板／制作期間 1ヶ月", box: "md:col-span-4 aspect-[3/2] md:aspect-[4/5]" },
  { href: "/interior/kulabel", image: "/images/interior/kulabel-1.jpg", title: "KuLaBel", meta: "看板デザイン・撮影", box: "md:col-span-8 aspect-[3/2] md:aspect-auto" },
];

export function WorksSection() {
  return (
    <section aria-labelledby="works-title" className="bg-white py-section text-ink">
      <div className="site-container">
        <h2 id="works-title" className="flex flex-wrap items-baseline gap-x-5">
          <span className="font-en text-title font-extrabold leading-none tracking-[-0.03em]">WORKS</span>
          <span className="font-bold">制作実績</span>
        </h2>
        <ul className="mt-10 grid gap-x-5 gap-y-9 md:grid-cols-12">
          {picks.map((w) => (
            <li key={w.href} className={`flex flex-col ${w.box.split(" ")[0]}`}>
              <Link href={w.href} className="group flex flex-1 flex-col">
                <Wipe className={`flex-1 ${w.box.split(" ").slice(1).join(" ")}`}>
                  <Image src={w.image} alt="" fill sizes="(min-width: 768px) 60vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </Wipe>
                <span className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-lg font-bold group-hover:text-blue">{w.title}</span>
                  <span className="text-sm text-text-sub">{w.meta}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
