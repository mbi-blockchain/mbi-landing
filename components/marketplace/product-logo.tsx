"use client";

import Image from "next/image";
import { useState } from "react";
import { LOGOS, monogram, type LogoEntry } from "@/components/landing/data/logos";

// a logo the landing's registry sets on an ink plate (white artwork) gets one here too
const DARK_PLATES = new Set(
  Object.values(LOGOS as Record<string, LogoEntry>)
    .filter((logo) => logo.plate === "dark" && logo.src)
    .map((logo) => logo.src),
);

const SIZES = {
  sm: { box: "h-10 w-14 rounded-lg", sizes: "56px", type: "text-[12px]", dot: "size-2.5" },
  md: { box: "h-12 w-18 rounded-xl", sizes: "72px", type: "text-[14px]", dot: "size-3" },
  lg: { box: "h-18 w-28 rounded-2xl", sizes: "112px", type: "text-[22px]", dot: "size-3.5" },
} as const;

// next/image takes a path from the site's root or an absolute URL; anything else is no logo
const usable = (src: string | null): src is string => !!src && (/^\/(?!\/)/.test(src) || /^https?:\/\//i.test(src));

/**
 * The product's logo on its plate, or its monogram when the listing has no usable logo or the file fails
 * to load. The name always stands beside it, so the picture is decorative (alt=""). `active` adds the
 * listing's emerald status dot on the plate's corner.
 */
export function ProductLogo({
  name,
  src,
  size = "md",
  active = true,
}: {
  name: string;
  src: string | null;
  size?: keyof typeof SIZES;
  active?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const s = SIZES[size];
  const show = usable(src) && !failed;
  const dark = show && DARK_PLATES.has(src);

  return (
    <span
      // a monogram stands on the blueprint grid of the page's drawn screens, a logo on a plain plate
      className={`relative inline-grid shrink-0 place-items-center border ${s.box} ${
        dark ? "border-ink bg-ink" : show ? "border-line bg-canvas" : "border-line [background:var(--ground-bg)]"
      }`}
    >
      {show ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={s.sizes}
          // a remote host is not on the optimiser's list: the file is served as the backend gives it
          unoptimized={!src.startsWith("/")}
          onError={() => setFailed(true)}
          className="object-contain p-[18%]"
        />
      ) : (
        <span aria-hidden className={`font-mono font-medium tracking-[0.04em] text-ink ${s.type}`}>
          {monogram(name)}
        </span>
      )}
      {active ? (
        <span aria-hidden className={`absolute -top-1 -right-1 rounded-full border-2 border-surface bg-accent ${s.dot}`} />
      ) : null}
    </span>
  );
}
