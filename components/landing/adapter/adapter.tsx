import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { adapter } from "../data/content";
import { SectionHead } from "../ui/section-head";
import { cssVars } from "../ui/css-vars";
import { TopologyInspector } from "./topology-inspector";

/*
  04 / MBI Adapter, on the white surface ground (the page's surface pair). The split on the page's
  line: the case on the left, the topology inspector on the right, its drawing taking the height the
  screen leaves.
  Dealt moment: iris-opens. The ground changes through a circle: an inset panel in the page's
  alabaster opens a disc with a hairline emerald ring until the white section stands whole; each
  block fades in only once the disc holds all of it. Scrubbed, done before the section's top is a
  fifth of the screen down; phones and reduced motion get the section as it is.
*/
export function Adapter() {
  return (
    <section
      id="adapter"
      aria-labelledby="adapter-title"
      data-moment="iris-opens"
      data-moment-opts='{"from":"base"}'
      className="section-box bp-frame bg-surface"
      style={cssVars({ "--h": 1, "--ht": 2, "--hm": 2 })}
    >
      <div className="wrap">
        <div className="flex flex-1 flex-col gap-y-12 lg:grid lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <SectionHead id="adapter-title" coordinate={adapter.coordinate} title={adapter.title} />
            <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.65] text-graphite md:text-[17px]">{adapter.summary}</p>

            {/* the spec band: the four kinds of network the provider takes in */}
            <div className="mt-8">
              <p className="mono-label text-[12px] text-muted">{adapter.spec.label}</p>
              <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label="Blockchain network types">
                {adapter.spec.types.map((type) => (
                  <li
                    key={type}
                    className="rounded-md border border-line-strong bg-canvas px-2 py-1 font-mono text-[13px] font-medium tracking-[0.02em] text-ink"
                  >
                    {type}
                  </li>
                ))}
                <li className="text-[15px] text-graphite">{adapter.spec.tail}</li>
              </ul>
            </div>

            <ul className="mt-8 space-y-3">
              {adapter.points.map((point) => (
                <li key={point} className="flex gap-3 text-[16px] leading-[1.5] text-ink">
                  <CheckIcon weight="light" size={18} aria-hidden className="mt-[3px] shrink-0 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-1 flex-col lg:col-span-7">
            <TopologyInspector networks={adapter.networks} />
          </div>
        </div>
      </div>
    </section>
  );
}
