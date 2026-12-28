import Image from "next/image";
import Link from "next/link";

/** Emblem and wordmark for the header, menu and footer. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="SPEED STICK DESIGNS inc. ホーム"
      className="group flex items-center gap-3 whitespace-nowrap font-en leading-none"
    >
      <Image
        src="/images/brand/speed-stick-logo.svg"
        alt=""
        width={486}
        height={470}
        loading="eager"
        className="h-12 w-auto shrink-0 transition-transform duration-500 group-hover:scale-105 lg:h-16"
      />
      {/* Two lines where the bar is tight: the narrowest phones and 1024–1279px. */}
      <span className="flex shrink-0 items-center gap-3 max-[23.4rem]:flex-col max-[23.4rem]:items-start max-[23.4rem]:gap-1.5 lg:max-xl:flex-col lg:max-xl:items-start lg:max-xl:gap-1.5">
        <span className="text-[1.125rem] font-extrabold tracking-[-0.01em]">SPEED STICK</span>
        <span
          aria-hidden
          className="h-6 w-[3px] -skew-x-[17deg] bg-aqua transition-transform duration-500 group-hover:scale-y-150 max-[23.4rem]:hidden lg:max-xl:hidden"
        />
        <span className="text-[0.8125rem] font-medium">DESIGNS inc.</span>
      </span>
    </Link>
  );
}
