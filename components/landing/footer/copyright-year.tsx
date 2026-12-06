import { cacheLife } from "next/cache";

/**
 * The current year for the legal line. Reading the clock is dynamic under Cache Components, so the
 * value is cached and refreshed daily instead of blocking the prerendered page.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
