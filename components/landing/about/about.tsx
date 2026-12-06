import { CoinsIcon, IdentificationCardIcon, ScalesIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { about } from "../data/content";
import { Coordinate, SectionTitle } from "../ui/section-head";
import { cssVars } from "../ui/css-vars";

const ICONS = {
  scales: ScalesIcon,
  shield: ShieldCheckIcon,
  coins: CoinsIcon,
  id: IdentificationCardIcon,
} as const;

/*
  03 / About. The editorial split on the page's line: the left column holds (sticky where the section
  runs past one screen) while the overview runs on the right, then the four pillars under their title,
  one white sheet divided by 1px crosshairs, standing at the foot of the screen (the title on the
  column's line, as the services index sets its own).
  Dealt moment: word-highlight. The statement under the h2 turns from half ink to ink word by word as
  it crosses the screen; its strong run, the platform's name, turns emerald. Scrubbed to the scroll,
  runs back on the way up; reduced motion and no script show it in full ink.
*/
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-moment="word-highlight"
      className="section-box bp-frame"
      style={cssVars({ "--h": 1, "--ht": 2, "--hm": 2 })}
    >
      <div className="wrap">
        <div className="flex flex-1 flex-col gap-y-10 lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav)+48px)]">
              <Coordinate>{about.coordinate}</Coordinate>
              <SectionTitle id="about-title" className="mt-4">
                {about.title}
              </SectionTitle>
              <p className="mo-wh__text mt-8 text-ink">
                {about.lead.before}
                <strong>{about.lead.strong}</strong>
                {about.lead.after}
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col lg:col-span-7">
            <div className="max-w-[65ch] space-y-4 text-[16px] leading-[1.65] text-graphite">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="mt-auto pt-10">
              <h3 className="text-[length:var(--t-h3)] leading-tight font-medium tracking-[-0.02em] text-ink">
                {about.pillarsTitle}
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {about.pillars.map((pillar) => {
                  const Icon = ICONS[pillar.icon];
                  return (
                    <li key={pillar.title} className="bg-surface p-5 md:px-6">
                      <h4 className="flex items-center gap-2.5 text-[16px] leading-snug font-medium tracking-[-0.01em] text-ink">
                        <Icon weight="light" size={22} aria-hidden className="shrink-0 text-accent" />
                        {pillar.title}
                      </h4>
                      <p className="mt-2 text-[15px] leading-[1.6] text-graphite">{pillar.body}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
