import Image from "next/image";
import { Wipe } from "@/components/ui/Wipe";

type Props = { id: string; en: string; ja: string; image: string; alt: string; side?: "left" | "right"; children?: React.ReactNode };

/** The original landing page's opener: a vertical title beside a photograph that runs off the screen. */
export function BannerTitle({ id, en, ja, image, alt, side = "left" }: Props) {
  const left = side === "left";
  return (
    <div className={`flex items-start gap-5 md:gap-10 ${left ? "pl-gutter" : "flex-row-reverse pr-gutter"}`}>
      <h2 id={id} className="flex shrink-0 gap-2 [writing-mode:vertical-rl]">
        <span className="text-sm font-medium md:text-base">{ja}</span>
        <span className="font-en text-[clamp(2.25rem,6vw,5.5rem)] font-extrabold leading-none tracking-[-0.01em]">{en}</span>
      </h2>
      <Wipe className="h-[clamp(13rem,25vw,24rem)] min-w-0 flex-1">
        <Image src={image} alt={alt} fill sizes="85vw" className="object-cover" />
      </Wipe>
    </div>
  );
}
