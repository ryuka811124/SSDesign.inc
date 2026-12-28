import Link from "next/link";

/** Typographic wordmark. The original logo artwork has not been supplied (docs/stage-1-2.md). */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="SPEED STICK DESIGNS inc. ホーム"
      className="flex items-center gap-2.5 whitespace-nowrap py-2 font-en leading-none"
    >
      <span className="text-[1.0625rem] font-extrabold tracking-[-0.01em]">SPEED STICK</span>
      <span aria-hidden className="h-5 w-[3px] rotate-[24deg] bg-steel" />
      <span className="text-[0.8125rem] font-medium">DESIGNS inc.</span>
    </Link>
  );
}
