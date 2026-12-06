import type { CSSProperties } from "react";

/** Typed passage for CSS custom properties in a style prop: cssVars({ "--i": 2 }). */
export function cssVars(vars: Record<`--${string}`, string | number>, rest?: CSSProperties): CSSProperties {
  return { ...(vars as CSSProperties), ...rest };
}
