import Link from "next/link";

/** Typographic wordmark for the header, menu and footer. The full emblem is on the contact page. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="SPEED STICK DESIGNS inc. ホーム"
      className="group flex items-center gap-3 whitespace-nowrap py-2 font-en leading-none"
    >
      <span className="text-[1.125rem] font-extrabold tracking-[-0.01em]">SPEED STICK</span>
      <span aria-hidden className="h-6 w-[3px] -skew-x-[17deg] bg-aqua transition-transform duration-500 group-hover:scale-y-150" />
      <span className="text-[0.8125rem] font-medium">DESIGNS inc.</span>
    </Link>
  );
}
