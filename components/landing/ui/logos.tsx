import Image from "next/image";
import { getLogo, getMark, monogram, type LogoEntry } from "../data/logos";

/** Typographic fallback: a monochrome geometric badge for a name with no logo file yet. */
export function MonogramBadge({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      role="img"
      aria-label={name}
      className={`inline-grid size-14 place-items-center border border-current font-mono text-[15px] font-medium tracking-[0.04em] ${className}`}
    >
      {monogram(name)}
    </span>
  );
}

/**
 * The partner's real logo in full colour on its specimen plate (white artwork gets an ink plate).
 * Falls back to the typographic badge when the registry holds no file.
 */
export function LogoPlate({ logoKey, name, className = "" }: { logoKey?: string; name: string; className?: string }) {
  const logo: LogoEntry | undefined = getLogo(logoKey);
  const dark = logo?.plate === "dark";
  return (
    <div
      className={`grid place-items-center border ${
        dark ? "border-ink bg-ink text-canvas" : "border-line bg-canvas text-ink"
      } ${className}`}
    >
      {logo?.src && logo.width && logo.height ? (
        <Image
          src={logo.src}
          alt={`${logo.name} logo`}
          width={logo.width}
          height={logo.height}
          sizes="200px"
          className="h-auto max-h-[56px] w-auto max-w-[72%] object-contain"
        />
      ) : (
        <MonogramBadge name={name} />
      )}
    </div>
  );
}

/**
 * The partner's logo as a one-colour mark (the black artwork `pnpm logos` generated from the client's
 * own file), drawn as an image at the tile's text weight. Falls back to the name set in type.
 */
export function MonoMark({
  logoKey,
  name,
  height = 30,
  decorative = false,
  className = "",
}: {
  logoKey?: string;
  name: string;
  height?: number;
  /** the name is written beside it: hide the mark from assistive tech */
  decorative?: boolean;
  className?: string;
}) {
  const mark = getMark(getLogo(logoKey)?.mark);
  if (!mark) {
    return (
      <span aria-hidden={decorative || undefined} className={`font-mono text-[15px] font-medium tracking-[0.04em] uppercase ${className}`}>
        {name}
      </span>
    );
  }
  const ratio = mark.width / mark.height;
  // wide wordmarks are held to the tile's width, square emblems to its height
  const h = ratio > 3 ? Math.round(height * 0.86) : ratio < 1.4 ? Math.round(height * 1.28) : height;
  return (
    <Image
      src={mark.src}
      alt={decorative ? "" : `${name} logo`}
      width={mark.width}
      height={mark.height}
      sizes={`${Math.round(h * ratio)}px`}
      className={`block max-w-full object-contain object-left ${className}`}
      style={{ height: h, width: "auto" }}
    />
  );
}
