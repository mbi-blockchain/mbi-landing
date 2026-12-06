import { Suspense } from "react";
import { cssVars } from "@/components/landing/ui/css-vars";
import { ActiveCount } from "./catalog";

export const marketplaceHeader = {
  eyebrow: "DIR // MBI Marketplace · Verified Solutions",
  titleLines: ["Explore the", "MBI Marketplace"],
  sub: "Discover ready-to-use blockchain products and infrastructure services designed to help organisations build trusted digital solutions faster.",
} as const;

/*
  The directory's head, on the page's left line: the eyebrow, the h1 and the brief's line, entering once
  on load as the landing's hero does (masked lines, then a fade). From md a telemetry strip in mono: the
  live count of active listings (it streams in with the catalog when a backend is set), the currency and
  the platform's position; from lg it stands in the right-hand column (the page's 7/5 split line), its first
  row level with the eyebrow.
*/
export function MarketplaceHeader() {
  return (
    <div className="wrap grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-start">
      <div className="hero-text lg:col-span-7">
        <p
          data-enter-fade
          style={cssVars({ "--i": 0 })}
          className="mono-label inline-flex items-center gap-2.5 text-[11px] text-graphite sm:text-[12px]"
        >
          <span aria-hidden className="breathe-dot" />
          {marketplaceHeader.eyebrow}
        </p>
        <h1
          id="marketplace-title"
          className="mt-5 text-(length:--t-h1) leading-[0.98] font-medium tracking-tighter text-ink md:mt-6"
        >
          {marketplaceHeader.titleLines.map((line, i) => (
            <span key={line} className="enter-line">
              <span style={cssVars({ "--line": i })}>{line}</span>
            </span>
          ))}
        </h1>
        <p
          data-enter-fade
          style={cssVars({ "--i": 1 })}
          className="mt-5 max-w-[56ch] text-(length:--t-lead) leading-[1.55] text-graphite md:mt-6"
        >
          {marketplaceHeader.sub}
        </p>
      </div>

      <dl
        data-enter-fade
        style={cssVars({ "--i": 2 })}
        className="hidden grid-cols-3 border-y border-line font-mono text-[12px] tracking-[0.06em] uppercase md:grid lg:col-span-5 lg:col-start-8 lg:grid-cols-1 lg:border-b-0"
      >
        <div className="flex flex-col gap-1.5 border-r border-line py-3.5 pr-4 lg:flex-row lg:items-baseline lg:justify-between lg:border-r-0 lg:border-b lg:pr-0">
          <dt className="text-muted">Listing</dt>
          <dd className="text-ink">
            <span className="tabular-nums">
              <Suspense fallback="--">
                <ActiveCount />
              </Suspense>
            </span>{" "}
            Active solutions
          </dd>
        </div>
        <div className="flex flex-col gap-1.5 border-r border-line py-3.5 pr-4 pl-4 lg:flex-row lg:items-baseline lg:justify-between lg:border-r-0 lg:border-b lg:px-0">
          <dt className="text-muted">Currency</dt>
          <dd className="text-ink">MYR / RM</dd>
        </div>
        <div className="flex flex-col gap-1.5 py-3.5 pl-4 lg:flex-row lg:items-baseline lg:justify-between lg:border-b lg:border-line lg:pl-0">
          <dt className="text-muted">Layer</dt>
          <dd className="text-ink">Neutral infrastructure</dd>
        </div>
      </dl>
    </div>
  );
}
