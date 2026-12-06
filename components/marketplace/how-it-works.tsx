import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Coordinate, SectionTitle } from "@/components/landing/ui/section-head";
import { cssVars } from "@/components/landing/ui/css-vars";
import { nav } from "@/components/landing/data/content";
import { CONTACT_SALES } from "@/lib/marketplace";

/*
  02 / Procurement (How it works): the page's dealt moment, pinned-chapters (the skill's kit,
  public/assets/moments, never edited). From 1024px on a screen 640px or taller the section holds for one
  screen of scroll while its three steps open one at a time at the left and the frame at the right changes to
  that step's screen; otherwise, under reduced motion and without script, every step stands as a row (a phone
  stacks them). Get Started and Contact Sales close the column, the last step's actions made real.

  The pictures are the marketplace's own UI, drawn small: the directory filtered, a specification sheet,
  its action bar. They are sized in the frame's own units (cqi) so they read the same in a row and live.
  The section is server-rendered and stays so: the moment moves the figures into the shared frame after
  hydration, and nothing on the client re-renders them.
*/

const steps = [
  {
    title: "Filter products by category",
    body: "Search by product or company. Each category’s count follows your search.",
    label:
      "The marketplace filtered by the search “supply”: the Supply Chain category holds two solutions, TraceChain by MIMOS Berhad and EITT by Zanko Sdn Bhd.",
    window: "filter",
  },
  {
    title: "Inspect the specification sheet",
    body: "Each listing opens to its plans in RM, highlights, features and benefits.",
    label: "TraceChain’s specification sheet, open at its three pricing plans: Starter, Business and Enterprise.",
    window: "sheet",
  },
  {
    title: "Choose a plan or contact sales",
    body: "Create an MBI account to subscribe, or ask MBI to plan your deployment.",
    label: "The foot of the specification sheet: the listing’s business benefits over Get Started and Contact Sales.",
    window: "actions",
  },
] as const;

/** A window of the marketplace: a mono path bar over its content, sized to the frame. */
function UiWindow({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className="flex h-full w-full max-w-[36em] flex-col overflow-hidden rounded-[1.1em] border border-line bg-surface text-[length:max(6px,2.25cqi)] leading-[1.35] text-ink shadow-diffuse">
      <div className="flex items-center justify-between gap-[1em] border-b border-line bg-canvas px-[1.3em] py-[0.75em] font-mono text-[0.82em] tracking-[0.06em] text-muted uppercase">
        <span className="truncate">{path}</span>
        <span className="flex shrink-0 gap-[0.4em]">
          <span className="size-[0.55em] rounded-full bg-line-strong" />
          <span className="size-[0.55em] rounded-full bg-line-strong" />
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-[1.3em]">{children}</div>
    </div>
  );
}

const Mono = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`font-mono text-[0.78em] tracking-[0.06em] uppercase ${className}`}>{children}</span>
);

function FilterWindow() {
  const cats = [
    ["All", "02", false],
    ["Supply Chain", "02", true],
    ["Interoperability", "01", false],
    ["Data and Analytics", "01", false],
    ["Tokenization", "00", false],
  ] as const;
  const listings = [
    ["TC", "TraceChain", "MIMOS Berhad"],
    ["EI", "EITT", "Zanko Sdn Bhd"],
  ] as const;
  return (
    <UiWindow path="Marketplace / filter">
      <div className="flex items-center gap-[0.8em] rounded-full border border-ink px-[1em] py-[0.6em]">
        <Mono className="text-graphite">Search</Mono>
        <span className="h-[1.1em] w-px bg-line-strong" />
        <span>
          supply<span className="ml-px inline-block h-[1.05em] w-[0.08em] translate-y-[0.15em] bg-ink" />
        </span>
      </div>
      <div className="mt-[1.2em] grid min-h-0 flex-1 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[1.2em]">
        <div className="flex flex-col gap-[0.2em]">
          {cats.map(([name, n, on]) => (
            <div
              key={name}
              className={`flex items-center justify-between rounded-[0.5em] px-[0.7em] py-[0.45em] ${
                on ? "bg-accent-tint text-accent-deep shadow-[inset_0.16em_0_0_var(--color-accent)]" : n === "00" ? "text-muted" : ""
              }`}
            >
              <span className="truncate">{name}</span>
              <Mono>{n}</Mono>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-[0.7em]">
          {listings.map(([mono, name, company]) => (
            <div key={name} className="flex items-center gap-[0.8em] rounded-[0.8em] border border-stone-200 bg-white p-[0.8em]">
              <span className="relative grid h-[2.6em] w-[3.4em] shrink-0 place-items-center rounded-[0.5em] border border-line bg-canvas">
                <Mono>{mono}</Mono>
                <span className="absolute -top-[0.25em] -right-[0.25em] size-[0.7em] rounded-full border-[0.15em] border-surface bg-accent" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">{name}</span>
                <span className="block truncate text-[0.85em] text-graphite">{company}</span>
              </span>
            </div>
          ))}
          <Mono className="mt-auto text-graphite">02 of 07 solutions</Mono>
        </div>
      </div>
    </UiWindow>
  );
}

function SheetWindow() {
  return (
    <UiWindow path="Spec sheet / TraceChain">
      <div className="flex items-start justify-between">
        <span className="relative h-[2.8em] w-[4.6em] rounded-[0.6em] border border-line bg-canvas">
          <Image src="/logos/mitracelogo.png" alt="" fill sizes="80px" className="object-contain p-[0.45em]" />
        </span>
        <span className="flex items-center gap-[0.45em] rounded-full bg-accent-tint px-[0.8em] py-[0.35em] text-accent-deep">
          <span className="size-[0.5em] rounded-full bg-accent" />
          <Mono>Active</Mono>
        </span>
      </div>
      <p className="mt-[0.8em] text-[1.45em] leading-tight font-medium tracking-[-0.02em]">TraceChain</p>
      <p className="text-[0.9em] text-graphite">MIMOS Berhad</p>
      <p className="mt-[1em] flex items-baseline gap-[0.6em] border-t border-line pt-[0.7em] font-medium">
        <Mono className="text-muted">02</Mono>Pricing Plans
      </p>
      <div className="mt-[0.4em] divide-y divide-line border-y border-line">
        {[
          ["Starter", "w-[4.5em]"],
          ["Business", "w-[5.2em]"],
          ["Enterprise", "w-[6em]"],
        ].map(([name, w]) => (
          <div key={name} className="flex items-center justify-between py-[0.4em]">
            <span>{name}</span>
            <span className={`h-[0.55em] rounded-full bg-ink/12 ${w}`} />
          </div>
        ))}
      </div>
      {/* the highlights stand from sm: a phone's 16:9 frame holds the sheet down to its plans */}
      <p className="mt-[1em] flex items-baseline gap-[0.6em] font-medium max-sm:hidden">
        <Mono className="text-muted">03</Mono>Key Highlights
      </p>
      <div className="mt-[0.4em] grid grid-cols-2 gap-px overflow-hidden rounded-[0.6em] border border-line bg-line max-sm:hidden">
        {["GS1 global standards", "Real-time track and trace", "Status alerts", "Recall information"].map((h) => (
          <span key={h} className="flex items-center gap-[0.5em] bg-surface px-[0.7em] py-[0.45em] text-[0.88em]">
            <span className="text-accent">✓</span>
            <span className="truncate">{h}</span>
          </span>
        ))}
      </div>
    </UiWindow>
  );
}

function ActionsWindow() {
  return (
    <UiWindow path="Spec sheet / TraceChain">
      <p className="flex items-baseline gap-[0.6em] font-medium">
        <Mono className="text-muted">05</Mono>Business Benefits
      </p>
      <div className="mt-[0.8em] flex flex-col gap-[0.75em]">
        {["Proof of origin for exports", "Faster recalls", "Regulatory compliance"].map((b, i) => (
          <div key={b} className="grid grid-cols-[2em_1fr] items-start">
            <Mono className="pt-[0.15em] text-accent-deep">0{i + 1}</Mono>
            <span>
              <span className="block font-medium">{b}</span>
              <span className="mt-[0.35em] block h-[0.5em] w-[85%] rounded-full bg-ink/8" />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto border-t border-line pt-[1em]">
        <Mono className="text-muted">Subscriptions run through an MBI account</Mono>
        <div className="mt-[0.7em] grid grid-cols-2 gap-[0.7em]">
          <span className="flex items-center justify-center gap-[0.5em] rounded-full bg-ink py-[0.75em] font-medium text-canvas">
            Get Started <span aria-hidden>→</span>
          </span>
          <span className="flex items-center justify-center rounded-full border border-line-strong py-[0.75em] font-medium">
            Contact Sales
          </span>
        </div>
      </div>
    </UiWindow>
  );
}

const WINDOWS = { filter: FilterWindow, sheet: SheetWindow, actions: ActionsWindow } as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      data-moment="pinned-chapters"
      style={cssVars({ "--h": 2 })}
      className="bp-frame relative pt-(--padt) pb-(--padb)"
    >
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <div>
            <Coordinate>02 / Procurement</Coordinate>
            <SectionTitle id="how-it-works-title" className="mt-4">
              How it works
            </SectionTitle>
          </div>
          <ol className="mo-pc__steps">
            {steps.map((step) => {
              const Window = WINDOWS[step.window];
              return (
                <li key={step.title} className="mo-pc__step">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <figure role="img" aria-label={step.label} className="mo-pc__visual mo-pc__visual--lit @container">
                    <Window />
                  </figure>
                </li>
              );
            })}
          </ol>
          {/* the last step's two actions, for real: they stay in the column while the steps change */}
          <div className="flex flex-wrap gap-3">
            <Link href={nav.getStarted.href} prefetch={false} className="btn btn-ink">
              {nav.getStarted.label}
              <ArrowRightIcon weight="light" size={16} aria-hidden className="btn-arrow" />
            </Link>
            <Link href={CONTACT_SALES.href} prefetch={false} className="btn btn-secondary">
              {CONTACT_SALES.label}
            </Link>
          </div>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}
