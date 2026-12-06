import type { ReactNode } from "react";
import {
  ArrowUpRightIcon,
  EyeSlashIcon,
  FileCodeIcon,
  FlowArrowIcon,
  GavelIcon,
  LockKeyIcon,
  SealCheckIcon,
  ShareNetworkIcon,
  ShieldCheckIcon,
  TerminalWindowIcon,
} from "@phosphor-icons/react/dist/ssr";
import { adapter, services } from "../data/content";
import { Coordinate, SectionTitle } from "../ui/section-head";
import { cssVars } from "../ui/css-vars";
import { GovernanceStack } from "./governance-stack";
import { SandboxTerminal } from "./sandbox-terminal";
import { EncryptionStatus } from "./encryption-status";
import { NetworkTicker } from "./network-ticker";

// the eight capabilities in the brief's order, with their sheet codes and icons
const CAPABILITY_ICONS = [
  ShareNetworkIcon, // Interoperability
  FlowArrowIcon, // Business Process Management
  FileCodeIcon, // Smart Contracts Builder
  GavelIcon, // Governance
  EyeSlashIcon, // Privacy
  LockKeyIcon, // Data Security
  TerminalWindowIcon, // Sandbox
  SealCheckIcon, // Standard Supported & Compliance
];
const code = (n: number) => `S.${String(n).padStart(2, "0")}`;

const TICKER_LABEL = `Networks the MBI Adapter connects: ${adapter.networks.map((n) => `${n.name} (${n.classification})`).join(", ")}`;

function Cell({
  codes,
  title,
  icon,
  className = "",
  children,
}: {
  codes: string;
  title: string;
  icon: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={`flex min-h-0 flex-col rounded-[2rem] border border-line bg-surface p-5 shadow-diffuse sm:p-7 ${className}`}>
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="mono-label text-[11px] text-muted">{codes}</p>
          <h3 className="mt-2 text-[length:var(--t-h3)] leading-tight font-medium tracking-[-0.02em] text-ink">{title}</h3>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-tint text-accent">{icon}</span>
      </header>
      <div className="mt-6 flex flex-1 flex-col">{children}</div>
    </article>
  );
}

/*
  05 / Services: Bento 2.0 on two sheets, each one screen (two on a phone, never more: a long feature
  grid is split, never shrunk). Sheet 05.1: the head split on the page's line (the h2 on the left, the
  intro and the documentation link on the right) over the two featured modules, the governance stack
  and the sandbox terminal. Sheet 05.2, the brief's 8 Core Capabilities: its h2 beside the index of all
  eight as one white sheet divided by hairlines, then the interoperability ticker beside the breathing
  security status. The four modules take turns across both sheets: one moves at a time, the others rest
  finished, and a module off screen gives its turn up.
*/
export function Services() {
  const caps = services.capabilities;
  return (
    <>
      <section
        id="services"
        aria-labelledby="services-title"
        className="section-box bp-frame"
        style={cssVars({ "--h": 1, "--hm": 2 })}
      >
        <div className="wrap">
          <div className="grid gap-x-6 gap-y-5 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Coordinate>{services.coordinate}</Coordinate>
              <SectionTitle id="services-title" className="mt-4">
                {services.title}
              </SectionTitle>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-[40rem] text-[16px] leading-[1.65] text-graphite md:text-[17px]">{services.intro}</p>
              <a
                href={services.docs.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-ink"
              >
                <span className="link-draw group-hover:bg-[length:100%_1px] group-hover:[background-position:0%_100%]">
                  {services.docs.label}
                </span>
                <ArrowUpRightIcon weight="light" size={16} aria-hidden className="text-accent" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid flex-1 grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-6 lg:mt-10">
            <Cell
              codes={`${code(4)} / ${code(8)}`}
              title="Governance & Compliance"
              icon={<GavelIcon weight="light" size={20} aria-hidden />}
              className="md:col-span-6 lg:col-span-5"
            >
              <GovernanceStack />
            </Cell>
            <Cell
              codes={`${code(7)} / ${code(3)}`}
              title="Sandbox & Smart Contracts"
              icon={<TerminalWindowIcon weight="light" size={20} aria-hidden />}
              className="md:col-span-6 lg:col-span-7"
            >
              <SandboxTerminal />
            </Cell>
          </div>
        </div>
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-title"
        className="section-box bp-frame"
        style={cssVars({ "--h": 1, "--hm": 2 })}
      >
        <div className="wrap">
          <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Coordinate>{services.capabilitiesCoordinate}</Coordinate>
              <SectionTitle id="capabilities-title" className="mt-4">
                {services.capabilitiesTitle}
              </SectionTitle>
            </div>
            <div className="lg:col-span-7">
              <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {caps.map((name, i) => {
                  const Icon = CAPABILITY_ICONS[i];
                  return (
                    <li key={name} className="flex flex-col gap-3 bg-surface p-4 md:p-5">
                      <span className="flex items-center justify-between gap-3">
                        <span className="mono-label text-[11px] text-muted">{code(i + 1)}</span>
                        <Icon weight="light" size={20} aria-hidden className="text-accent" />
                      </span>
                      <span className="text-[15px] leading-snug font-medium text-ink md:text-[16px]">{name}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="mt-8 grid flex-1 grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-6 lg:mt-10">
            <Cell
              codes={code(1)}
              title="Interoperability"
              icon={<ShareNetworkIcon weight="light" size={20} aria-hidden />}
              className="md:col-span-7"
            >
              <NetworkTicker networks={adapter.networks} label={TICKER_LABEL} />
            </Cell>
            <Cell
              codes={`${code(6)} / ${code(5)}`}
              title="Data Security & Privacy"
              icon={<ShieldCheckIcon weight="light" size={20} aria-hidden />}
              className="md:col-span-5"
            >
              <EncryptionStatus />
            </Cell>
          </div>
        </div>
      </section>
    </>
  );
}
