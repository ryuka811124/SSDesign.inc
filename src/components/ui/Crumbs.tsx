import Link from "next/link";

export function Crumbs({ trail, current }: { trail?: [string, string][]; current: string }) {
  return (
    <nav aria-label="パンくずリスト" className="text-[0.8125rem]">
      <ol className="flex flex-wrap items-center gap-x-2">
        {([["/", "ホーム"], ...(trail ?? [])] as [string, string][]).map(([href, label]) => (
          <li key={href} className="flex items-center gap-2">
            <Link href={href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{label}</Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
