import type { Work } from "@/types";

export function WorkFacts({ work, dark = false }: { work: Work; dark?: boolean }) {
  return (
    <div>
      <h2 className="text-lg font-bold leading-snug md:text-xl">{work.client}</h2>
      <p lang="en" className={`mt-1 font-en text-xs font-semibold tracking-[0.04em] ${dark ? "text-aqua" : "text-text-sub"}`}>{work.en}</p>
      <p className={dark ? "mt-1 text-mist" : "mt-1"}>{work.industry}</p>
      <dl className="mt-3 flex flex-wrap gap-x-6 text-sm">
        <div className="flex gap-2"><dt className="font-bold">カテゴリー</dt><dd>{work.category}</dd></div>
        <div className="flex gap-2"><dt className="font-bold">制作期間</dt><dd>{work.period}</dd></div>
      </dl>
    </div>
  );
}
