"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";

/*
  The ecosystem as a split-pane dossier: the rail on the left (products, then featured partners) is a
  vertical tab list (three across below lg), its words on the page's margin line; the active entry
  carries one shared layoutId marker, an emerald line over its row's foot rule, that springs between
  rows. The right side is the entry's listing as the platform's ecosystem directory shows it: a white
  sheet under a window bar (where it sits in the directory, its place in its group), its content
  swapping through AnimatePresence mode="wait". The panes themselves are rendered on the server and
  handed in, so this leaf only owns the selection.
*/

export type RailItem = { id: string; title: string; qualifier?: string; group: string };

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const pad = (n: number) => String(n).padStart(2, "0");

export function EcosystemDossier({
  groups,
  items,
  panes,
}: {
  groups: ReadonlyArray<{ key: string; label: string }>;
  items: readonly RailItem[];
  panes: Record<string, ReactNode>;
}) {
  const [active, setActive] = useState(items[0].id);
  const reduced = useReducedMotion();
  const uid = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const current = items.find((it) => it.id === active) ?? items[0];
  const siblings = items.filter((it) => it.group === current.group);
  const groupLabel = groups.find((g) => g.key === current.group)?.label ?? "";

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    const id = items[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <div className="grid flex-1 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-6">
      <LayoutGroup id={uid}>
        <div
          role="tablist"
          aria-label="Ecosystem products and featured partners"
          aria-orientation="vertical"
          className="lg:col-span-5"
        >
          {groups.map((group) => {
            const groupItems = items.filter((it) => it.group === group.key);
            return (
              <div key={group.key} className="mb-6 last:mb-0">
                <p aria-hidden className="mono-label mb-2 flex items-center justify-between text-[11px] text-muted">
                  <span>{group.label}</span>
                  <span>{String(groupItems.length).padStart(2, "0")}</span>
                </p>
                <div className="grid grid-cols-3 gap-x-6 lg:grid-cols-1 lg:gap-x-0 lg:border-t lg:border-line">
                  {groupItems.map((it) => {
                    const i = items.findIndex((x) => x.id === it.id);
                    const selected = it.id === active;
                    return (
                      <button
                        key={it.id}
                        ref={(el) => {
                          tabRefs.current[it.id] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`${uid}-tab-${it.id}`}
                        aria-selected={selected}
                        aria-controls={`${uid}-pane`}
                        tabIndex={selected ? 0 : -1}
                        onClick={() => setActive(it.id)}
                        onKeyDown={(e) => onKeyDown(e, i)}
                        className="group relative flex min-h-11 items-center justify-between gap-3 border-b border-line py-2.5 pr-3 text-left lg:pr-1"
                      >
                        {selected ? (
                          <motion.span
                            layoutId="dossier-marker"
                            aria-hidden
                            className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                            transition={reduced ? { duration: 0 } : spring}
                          />
                        ) : null}
                        <span className="relative flex min-w-0 items-baseline gap-3">
                          <span className="mono-label hidden text-[11px] text-muted lg:inline">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-[15px] leading-tight font-medium transition-colors duration-150 lg:text-[16px] ${
                              selected ? "text-ink" : "text-graphite group-hover:text-ink"
                            }`}
                          >
                            {it.title}
                          </span>
                        </span>
                        {it.qualifier ? (
                          <span className="relative hidden font-mono text-[11px] tracking-[0.04em] text-muted uppercase lg:inline">
                            {it.qualifier}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </LayoutGroup>

      <div
        role="tabpanel"
        id={`${uid}-pane`}
        aria-labelledby={`${uid}-tab-${active}`}
        data-ui
        className="flex flex-col overflow-hidden rounded-[2rem] border border-line bg-surface shadow-diffuse lg:col-span-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line bg-canvas/60 px-5 py-3.5 sm:px-8">
          <p className="min-w-0 font-mono text-[11px] leading-snug tracking-[0.06em] text-muted uppercase">
            Ecosystem <span aria-hidden>/</span> {groupLabel} <span aria-hidden>/</span>{" "}
            <span className="text-ink">{current.title}</span>
          </p>
          <p className="shrink-0 font-mono text-[11px] leading-snug tracking-[0.06em] text-muted">
            {pad(siblings.findIndex((it) => it.id === current.id) + 1)} / {pad(siblings.length)}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col"
            >
              {panes[active]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
