import marks from "./logo-marks.json";

/**
 * Logo registry. Files live in public/logos/ (the client's own files, in full colour).
 * One-colour marks for the directory are generated from them into public/logos/mono/ by `pnpm logos`.
 *
 * To add a partner: drop its logo into public/logos/, run `pnpm logos`, then add an entry here.
 * An entry with no file renders as a typographic badge, so a missing logo never shows a broken image.
 */

type MarkKey = keyof typeof marks;

export type LogoEntry = {
  name: string;
  /** full-colour file, for the dossier's specimen plate */
  src?: string;
  width?: number;
  height?: number;
  /** the plate a full-colour file needs: white artwork sits on ink */
  plate?: "light" | "dark";
  /** key of the generated one-colour mark */
  mark?: MarkKey;
};

export const LOGOS = {
  mbiEmblem: { name: "Malaysia Blockchain Infrastructure", src: "/logos/mbi.webp", width: 616, height: 696 },
  mitrace: { name: "Mitrace", src: "/logos/mitracelogo.png", width: 991, height: 406, plate: "light", mark: "mitracelogo" },
  zenithblox: { name: "ZenithBlox", src: "/logos/zenithblox.svg", width: 203, height: 42, plate: "dark", mark: "zenithblox" },
  lumen: { name: "Lumen", src: "/logos/lumen.avif", width: 813, height: 247, plate: "dark", mark: "lumen" },
  proofeasy: { name: "ProofEasy", src: "/logos/proofeasy.png", width: 2598, height: 546, plate: "dark", mark: "proofeasy" },
  mycert: { name: "myCert", src: "/logos/myCert.png", width: 776, height: 261, plate: "light", mark: "myCert" },
  zetrix: { name: "Zetrix", src: "/logos/zetrixlogo.png", width: 877, height: 212, plate: "light", mark: "zetrixlogo" },
  alhidayah: { name: "Al-Hidayah Group", src: "/logos/alhidayah.png", width: 200, height: 200, plate: "light", mark: "alhidayah" },
  zanko: { name: "Zanko", src: "/logos/zankologoo.png", width: 2206, height: 573, plate: "light", mark: "zankologoo" },
  eitt: { name: "EITT", mark: "eittlogo" },
  rightcliq: { name: "RightCliq", mark: "rightcliq" },
  bayani: { name: "BayaniChain", mark: "bayanilogo" },
  mimos: { name: "MIMOS", mark: "mimoslogo" },
  unimy: { name: "UNIMY", mark: "unimy" },
  eni: { name: "ENI", mark: "enilogo" },
} satisfies Record<string, LogoEntry>;

export type LogoKey = keyof typeof LOGOS;

export function getLogo(key?: string): LogoEntry | undefined {
  return key && key in LOGOS ? (LOGOS as Record<string, LogoEntry>)[key] : undefined;
}

export function getMark(key?: MarkKey) {
  return key ? marks[key] : undefined;
}

/** Two-letter monogram for the typographic fallback badge. */
export function monogram(name: string) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/);
  const first = words[0] ?? "";
  if (words.length > 1) return (first[0] + words[1][0]).toUpperCase();
  const caps = first.match(/[A-Z]/g);
  if (caps && caps.length >= 2) return (caps[0] + caps[1]).toUpperCase();
  return first.slice(0, 2).toUpperCase();
}
