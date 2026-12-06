import { ArrowDownRightIcon } from "@phosphor-icons/react/dist/ssr";
import { highlights } from "../data/content";
import { SectionHead } from "../ui/section-head";
import { cssVars } from "../ui/css-vars";

/*
  02 / Highlights: a numbered ledger, full width, set on the page's lines: the large mono index on the
  left line, the title in the middle, the description on the split line every section shares. The
  ledger stands at the foot of the screen under the heading; each row jumps to the section that proves
  it, and on hover its ground shifts to white and a hairline emerald bar draws down its left edge.
*/
export function Highlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className="section-box bp-frame"
      style={cssVars({ "--h": 1, "--hm": 1 })}
    >
      <div className="wrap">
        <SectionHead id="highlights-title" coordinate={highlights.coordinate} title={highlights.title} />

        <ol className="mt-auto pt-8 md:pt-12">
          {highlights.rows.map((row) => (
            <li key={row.index} className="border-b border-line">
              <a
                href={row.href}
                className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 py-6 transition-colors duration-200 ease-[var(--ease-ui)] before:absolute before:inset-y-0 before:left-0 before:w-[2px] before:origin-top before:scale-y-0 before:bg-accent before:transition-transform before:duration-200 before:ease-[var(--ease-ui)] hover:bg-surface/80 hover:before:scale-y-100 focus-visible:before:scale-y-100 md:grid-cols-12 md:items-baseline md:gap-x-6 md:py-9 lg:py-10"
              >
                <span className="font-mono text-[15px] leading-none font-medium tracking-[0.02em] text-muted transition-colors duration-150 group-hover:text-accent md:col-span-1 md:text-[clamp(26px,2.6vw,40px)] md:font-normal md:tracking-[-0.02em]">
                  {row.index}
                </span>
                <span className="flex items-start justify-between gap-3 md:col-span-4">
                  <h3 className="text-[length:var(--t-h3)] leading-[1.15] font-medium tracking-[-0.025em] text-ink">{row.title}</h3>
                  <ArrowDownRightIcon weight="light" size={18} aria-hidden className="mt-0.5 shrink-0 text-accent md:hidden" />
                </span>
                <p className="col-start-2 max-w-[56ch] text-[15px] leading-[1.6] text-graphite md:col-span-5 md:col-start-auto md:text-[17px] md:leading-[1.65]">
                  {row.body}
                </p>
                <span className="hidden items-center justify-end gap-2 text-[14px] font-medium text-ink md:col-span-2 md:flex">
                  <span className="link-draw hidden group-hover:bg-[length:100%_1px] lg:inline">{row.link}</span>
                  <span className="sr-only lg:hidden">{row.link}</span>
                  <ArrowDownRightIcon
                    weight="light"
                    size={16}
                    aria-hidden
                    className="text-accent transition-transform duration-150 ease-[var(--ease-ui)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
