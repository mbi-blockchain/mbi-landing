import Link from "next/link";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckIcon,
  CircuitryIcon,
  TrendUpIcon,
} from "@phosphor-icons/react/dist/ssr";
import { partnerships } from "../data/content";
import { Coordinate, SectionTitle } from "../ui/section-head";
import { MonoMark } from "../ui/logos";
import { cssVars } from "../ui/css-vars";
import { TrackMap } from "./track-map";

type Track = (typeof partnerships.tracks)[number];

// one editorial row: the title on the column's line with its icon at the row's end, the brief's line,
// and for technology its four sub-tracks as a mono run
function TrackRow({ track, icon: Icon }: { track: Track; icon: PhosphorIcon }) {
  const subTracks = "subTracks" in track ? track.subTracks : undefined;
  return (
    <li className="flex grow flex-col border-b border-line py-5 first:border-t md:py-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[length:var(--t-h3)] leading-tight font-medium tracking-[-0.025em] text-ink">{track.title}</h3>
        <Icon weight="light" size={24} aria-hidden className="shrink-0 text-accent" />
      </div>
      <p className="mt-2 max-w-[46ch] text-[16px] leading-[1.6] text-graphite">{track.body}</p>
      {subTracks ? (
        <ul
          className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[12px] leading-relaxed font-medium tracking-[0.04em] text-ink uppercase"
          aria-label={`${track.title} tracks`}
        >
          {subTracks.map((sub) => (
            <li key={sub} className="flex gap-3 after:text-muted after:content-['/'] last:after:content-none">
              {sub}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function CheckList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="text-[length:var(--t-h3)] leading-tight font-medium tracking-[-0.02em] text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[16px] leading-[1.5] text-ink">
            <CheckIcon weight="light" size={18} aria-hidden className="mt-[3px] shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/*
  07 / Partnerships on two sheets, each one screen (two on a phone, never more).
  Sheet 07.1: the head split on the page's line, then the three tracks as editorial rows on the left
  (technology with its four sub-tracks, business, investment), ruled by hairlines and sharing the
  height the screen leaves, beside the map of how they meet: MBI at the core, the tracks its branches,
  each track's own words its leaves (the skill's diagram kit; one pulse cycle while on screen).
  Sheet 07.2: its heading with the Join Us action beside it (the page's last section closes on its
  action), then the brief's architectural comparison, a top rule over each column and one hairline in
  the gutter between them (why, and what partners get; stacked, the lists part by air), then the
  directory of the ecosystem's organisations as one white sheet divided by hairlines, on the screen's
  foot. Before the dark footer it keeps the same air on both sides of the band's edge (below md
  (--padt + --padb) / 2 a side).
*/
export function Partnerships() {
  const [technology, business, investment] = partnerships.tracks;
  // MIMOS spearheads MBI: its tile leads the directory across two columns, so every row is full
  const lead = partnerships.directory.find((d) => d.logo === "mimos");
  const directory = lead ? [lead, ...partnerships.directory.filter((d) => d !== lead)] : partnerships.directory;

  return (
    <>
      <section
        id="partnerships"
        aria-labelledby="partnerships-title"
        className="section-box bp-frame"
        style={cssVars({ "--h": 1, "--hm": 2 })}
      >
        <div className="wrap">
          <div className="grid gap-x-6 gap-y-5 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Coordinate>{partnerships.coordinate}</Coordinate>
              <SectionTitle id="partnerships-title" className="mt-4">
                {partnerships.title}
              </SectionTitle>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-[40rem] text-[length:var(--t-lead)] leading-[1.55] text-graphite">{partnerships.intro}</p>
            </div>
          </div>

          <div className="mt-10 flex flex-1 flex-col gap-8 lg:mt-12 lg:grid lg:grid-cols-12 lg:gap-x-6">
            <ul className="flex flex-col lg:col-span-5">
              <TrackRow track={technology} icon={CircuitryIcon} />
              <TrackRow track={business} icon={BriefcaseIcon} />
              <TrackRow track={investment} icon={TrendUpIcon} />
            </ul>
            <div className="flex flex-1 flex-col lg:col-span-7">
              <TrackMap core="MBI" branches={partnerships.map.branches} alt={partnerships.map.alt} />
            </div>
          </div>
        </div>
      </section>

      <section
        id="partner-benefits"
        aria-labelledby="partner-benefits-title"
        className="section-box bp-frame max-md:pb-[calc((var(--padt)_+_var(--padb))_/_2)]"
        style={cssVars({ "--h": 1, "--hm": 2 })}
      >
        <div className="wrap">
          {/* the heading and the action as one line: Partner with MBI, Join Us */}
          <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
            <div>
              <Coordinate>{partnerships.benefitsCoordinate}</Coordinate>
              <SectionTitle id="partner-benefits-title" className="mt-4">
                {partnerships.benefitsTitle}
              </SectionTitle>
            </div>
            <Link href={partnerships.cta.href} prefetch={false} className="btn btn-primary">
              {partnerships.cta.label}
              <ArrowRightIcon weight="light" size={16} aria-hidden className="btn-arrow" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-y-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-5 lg:border-t lg:border-line lg:pt-10">
              <CheckList title={partnerships.why.title} items={partnerships.why.items} />
            </div>
            <div className="relative lg:col-span-7 lg:border-t lg:border-line lg:pt-10 lg:before:absolute lg:before:inset-y-0 lg:before:-left-3 lg:before:w-px lg:before:bg-line">
              <CheckList title={partnerships.benefits.title} items={partnerships.benefits.items} />
            </div>
          </div>

          <div className="mt-auto pt-12">
            <h3 className="text-[length:var(--t-h3)] leading-tight font-medium tracking-[-0.02em] text-ink">
              {partnerships.directoryTitle}
            </h3>
            <ul className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4 lg:grid-cols-6">
              {directory.map((d) => (
                <li key={d.href} className={`bg-surface ${d === lead ? "col-span-2" : ""}`}>
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full min-h-24 flex-col justify-between gap-4 p-3 text-ink transition-colors duration-200 ease-[var(--ease-ui)] hover:bg-canvas sm:p-4 md:min-h-28 md:p-5 lg:min-h-24"
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span className="mono-label text-[11px] text-muted transition-colors duration-150 group-hover:text-ink">
                        {d.name}
                      </span>
                      <ArrowUpRightIcon
                        weight="light"
                        size={14}
                        aria-hidden
                        className="shrink-0 text-muted transition-[color,transform] duration-150 ease-[var(--ease-ui)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </span>
                    <MonoMark
                      logoKey={d.logo}
                      name={d.name}
                      height={26}
                      decorative
                      className="self-start opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
