import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { hero } from "../data/content";
import { cssVars } from "../ui/css-vars";
import { InteropBlueprint } from "./interop-blueprint";

/*
  01 / Hero: one composition (.hero-text) in two columns of one height, the promise on the left (seven
  of twelve columns, the brief's 60) and the live blueprint on the right (five, its 40). The blueprint
  takes all the height the screen leaves, so the hero ends its content on its bottom padding at every
  width; on a phone it stacks under the words and takes what the first screen leaves.
*/
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      data-enter
      className="bp-frame relative flex min-h-[100dvh] flex-col pt-[calc(var(--nav)+28px)] pb-6 md:pt-[calc(var(--nav)+40px)] md:pb-16"
    >
      <div className="wrap flex flex-1 flex-col">
        <div className="hero-text grid flex-1 grid-cols-1 grid-rows-[auto_1fr] gap-x-6 gap-y-6 md:grid-cols-2 md:gap-y-8 md:grid-rows-1 lg:grid-cols-[minmax(0,1fr)_calc((100%_-_264px)*5/12_+_96px)]">
          <div className="hero-col flex min-w-0 flex-col">
            <p
              data-enter-fade
              style={cssVars({ "--i": 0 })}
              className="mono-label inline-flex items-center gap-2.5 self-start rounded-full border border-line bg-surface py-1.5 pr-3.5 pl-3 text-[11px] text-graphite sm:text-[12px]"
            >
              <span aria-hidden className="breathe-dot" />
              {hero.eyebrow}
            </p>

            <h1
              id="hero-title"
              className="mt-5 text-[length:var(--t-h1)] leading-[0.98] font-medium tracking-tighter text-ink md:mt-8"
            >
              {hero.titleLines.map((line, i) => (
                <span key={line} className="enter-line">
                  <span style={cssVars({ "--line": i })}>{line}</span>
                </span>
              ))}
            </h1>

            <p
              data-enter-fade
              style={cssVars({ "--i": 1 })}
              className="mt-5 max-w-[36rem] text-[length:var(--t-lead)] leading-[1.55] text-graphite md:mt-7"
            >
              {hero.sub}
            </p>

            <div data-enter-fade style={cssVars({ "--i": 2 })} className="mt-6 flex flex-wrap gap-3 md:mt-10">
              <Link href={hero.primary.href} prefetch={false} className="btn btn-primary">
                {hero.primary.label}
                <ArrowRightIcon weight="light" size={16} aria-hidden className="btn-arrow" />
              </Link>
              <Link href={hero.secondary.href} prefetch={false} className="btn btn-ink">
                {hero.secondary.label}
              </Link>
            </div>

            <div data-enter-fade style={cssVars({ "--i": 3 })} className="mt-6 max-w-[36rem] md:mt-12">
              <ul
                aria-label="Platform principles"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 md:gap-x-7 md:pt-5"
              >
                {hero.trust.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[14px] font-medium text-ink md:gap-2.5 md:text-[15px]">
                    <span aria-hidden className="size-1.5 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mono-label mt-3 text-[11px] text-balance text-muted sm:text-[12px]">{hero.fact}</p>
            </div>
          </div>

          <div className="hero-col flex min-w-0 flex-col">
            <div data-enter-media className="flex flex-1 flex-col">
              <InteropBlueprint />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
