import { ecosystem, type DossierEntry } from "../data/content";
import { Coordinate, SectionTitle } from "../ui/section-head";
import { LogoPlate } from "../ui/logos";
import { cssVars } from "../ui/css-vars";
import { EcosystemDossier } from "./ecosystem-dossier";

/** One entry's spec sheet: its name beside the logo plate, the description, its four tags. */
function DossierPane({ entry }: { entry: DossierEntry }) {
  return (
    <article className="flex flex-1 flex-col">
      {/* on a phone the plate leads the sheet across its width; from sm it stands beside the name */}
      <div className="mb-5 sm:hidden">
        <LogoPlate logoKey={entry.logo} name={entry.title} className="aspect-[16/7] w-full rounded-xl" />
      </div>
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-[length:var(--t-h3)] leading-tight font-medium tracking-[-0.025em] text-ink">{entry.title}</h3>
            {entry.qualifier ? (
              <span className="rounded-full bg-accent-tint px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.05em] text-accent-deep uppercase">
                {entry.qualifier}
              </span>
            ) : null}
          </div>
        </div>
        <div className="hidden shrink-0 sm:block">
          <LogoPlate logoKey={entry.logo} name={entry.title} className="aspect-[3/2] w-32 rounded-xl" />
        </div>
      </div>

      <p className="mt-5 max-w-[62ch] text-[16px] leading-[1.7] text-graphite">{entry.description}</p>

      <div className="mt-auto pt-8">
        <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
          {entry.tags.map((tag) => (
            <li key={tag} className="flex items-center gap-2.5 border-b border-line py-2.5 text-[14px] font-medium text-ink sm:odd:pr-4">
              <span aria-hidden className="size-1.5 shrink-0 bg-accent" />
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/*
  06 / Ecosystem: six products and three featured partners as a split-pane dossier on the page's
  line: the rail on the left (products, then featured partners), on the right the entry's listing in
  the platform's ecosystem directory (a white spec sheet under its window bar), taking the height the
  screen leaves.
*/
export function Ecosystem() {
  const groups = (["product", "partner"] as const).map((key) => ({ key, label: ecosystem.groups[key] }));
  const panes = Object.fromEntries(ecosystem.entries.map((entry) => [entry.id, <DossierPane key={entry.id} entry={entry} />]));

  const items = ecosystem.entries.map(({ id, title, qualifier, group }) => ({ id, title, qualifier, group }));

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-title"
      className="section-box bp-frame"
      style={cssVars({ "--h": 1, "--ht": 2, "--hm": 2 })}
    >
      <div className="wrap">
        <Coordinate>{ecosystem.coordinate}</Coordinate>
        <div className="mt-4 grid gap-x-6 gap-y-4 lg:grid-cols-12 lg:items-start">
          <SectionTitle id="ecosystem-title" className="lg:col-span-5">
            {ecosystem.title}
          </SectionTitle>
          <div className="lg:col-span-7">
            <p className="max-w-[40rem] text-[16px] leading-[1.65] text-graphite md:text-[17px]">{ecosystem.intro}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-1 flex-col lg:mt-12">
          <EcosystemDossier groups={groups} items={items} panes={panes} />
        </div>
      </div>
    </section>
  );
}
