import Image from "next/image";
import { LOGOS } from "../data/logos";

/**
 * The MBI emblem (the client's own file, unaltered), the MBI monogram and the wordmark.
 * `inline` (the header): one line, the wordmark shown where the bar has room for it (from 640px, and
 * again from 1280px once the desktop links have taken their place). `stacked` (the footer): the
 * wordmark on two lines under nothing else, beside a larger emblem.
 */
export function Brand({ variant = "inline", tone = "light" }: { variant?: "inline" | "stacked"; tone?: "light" | "dark" }) {
  const emblem = LOGOS.mbiEmblem;
  const dark = tone === "dark";

  if (variant === "stacked") {
    return (
      <span className="inline-flex items-center gap-3">
        <Image src={emblem.src} alt="" width={emblem.width} height={emblem.height} sizes="44px" className="h-11 w-auto" />
        <span className={`flex flex-col text-[17px] leading-[1.1] tracking-[-0.01em] ${dark ? "text-canvas" : "text-ink"}`}>
          <span className="font-semibold">Malaysia Blockchain</span>
          <span className={`font-medium ${dark ? "text-[#a3a3a8]" : "text-graphite"}`}>Infrastructure</span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <Image
        src={emblem.src}
        alt=""
        width={emblem.width}
        height={emblem.height}
        priority
        sizes="32px"
        className="h-7 w-auto sm:h-8"
      />
      <span className="text-[16px] leading-none font-semibold tracking-[-0.01em] text-ink">MBI</span>
      <span aria-hidden className="hidden h-4 w-px bg-line-strong sm:block lg:hidden xl:block" />
      <span className="hidden text-[14px] leading-none font-medium tracking-[-0.005em] text-graphite sm:inline lg:hidden xl:inline">
        Malaysia Blockchain Infrastructure
      </span>
    </span>
  );
}
