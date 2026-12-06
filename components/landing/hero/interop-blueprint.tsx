"use client";

import { memo, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLoopRunning } from "../motion/motion-store";

/*
  The hero's live drawing, one SVG on a blueprint sheet: four networks wired to MBI Core. Every 3 s a
  packet leaves one network, passes through the core and lands on another, tracing its route in
  emerald; as it crosses the core the three protocol tags light in turn. Paused by the header switch,
  still under reduced motion (the first route stands, fully traced).
  Everything is laid out in the box's own pixels (measured), so the sheet can take any shape the hero
  gives it, from a phone's short strip to the desktop's tall column, without stretching a line.
*/

const TRAVEL = 2.1; // s, one packet from network to network
const CYCLE = 3000; // ms, one route

type Net = "zetrix" | "polygon" | "fabric" | "quantum";
type Pt = readonly [number, number];

const NODES: Record<Net, { name: string; side: "l" | "r"; row: "t" | "b" }> = {
  zetrix: { name: "Zetrix", side: "l", row: "t" },
  polygon: { name: "Polygon", side: "r", row: "t" },
  fabric: { name: "Hyperledger Fabric", side: "l", row: "b" },
  quantum: { name: "Quantum Chain", side: "r", row: "b" },
};
const NETS = Object.keys(NODES) as Net[];

const ROUTES: ReadonlyArray<readonly [Net, Net]> = [
  ["zetrix", "quantum"],
  ["fabric", "polygon"],
  ["polygon", "zetrix"],
  ["quantum", "fabric"],
];

const TAGS = ["ISO / GS1", "E2E ENCRYPTED", "NEUTRAL ROUTING"];

const pathOf = (pts: readonly Pt[]) => `M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L")}`;

function layout(W: number, H: number) {
  const compact = W < 420;
  const pad = compact ? 14 : 22;
  const fs = compact ? 11.5 : 13; // node labels (Geist)
  const ms = compact ? 9.5 : 10.5; // mono labels (Geist Mono, uppercase, tracked)
  const charW = fs * 0.58;
  const monoW = ms * 0.66;

  // the sheet's head: figure label left, live mark right
  const headY = pad + ms;

  // the foot: the route readout, then the tags, wrapped to the width
  const tagH = compact ? 22 : 26;
  const tagGap = 6;
  const tagW = TAGS.map((t) => t.length * monoW + (compact ? 16 : 22));
  const rows: number[][] = [[]];
  let lineW = 0;
  tagW.forEach((w, i) => {
    const need = (rows[rows.length - 1].length ? tagGap : 0) + w;
    if (lineW + need > W - 2 * pad && rows[rows.length - 1].length) {
      rows.push([i]);
      lineW = w;
    } else {
      rows[rows.length - 1].push(i);
      lineW += need;
    }
  });
  const readH = fs + 4;
  const footH = readH + 12 + rows.length * tagH + (rows.length - 1) * tagGap;
  const footTop = H - pad - footH;
  const tags = rows.flatMap((row, r) => {
    let x = pad;
    return row.map((i) => {
      const t = { i, x, y: footTop + readH + 12 + r * (tagH + tagGap), w: tagW[i], h: tagH };
      x += tagW[i] + tagGap;
      return t;
    });
  });

  // the diagram between head and foot
  const top = headY + (compact ? 16 : 26);
  const bottom = footTop - (compact ? 14 : 24);
  const dh = Math.max(120, bottom - top);
  const nh = compact ? 28 : 36;
  const inset = Math.min(28, dh * 0.05);

  const core = {
    w: Math.round(Math.min(132, Math.max(88, W * 0.26))),
    h: compact ? 52 : 64,
    x: W / 2,
    y: top + dh / 2,
  };

  const nodes = Object.fromEntries(
    NETS.map((id) => {
      const n = NODES[id];
      const w = n.name.length * charW + (compact ? 28 : 36);
      const x = n.side === "l" ? pad : W - pad - w;
      const y = n.row === "t" ? top + inset + nh / 2 : top + dh - inset - nh / 2;
      return [id, { ...n, w, h: nh, x, y }];
    }),
  ) as Record<Net, (typeof NODES)[Net] & { w: number; h: number; x: number; y: number }>;

  // each wire runs along the sheet, then turns square into the core, like a drawn circuit; a node
  // too wide for that drops its wire straight from its own edge
  const wire = (id: Net): Pt[] => {
    const n = nodes[id];
    const entryX = core.x + (n.side === "l" ? -1 : 1) * core.w * 0.24;
    const edgeY = n.row === "t" ? core.y - core.h / 2 : core.y + core.h / 2;
    const inner = n.side === "l" ? n.x + n.w : n.x;
    const roomy = n.side === "l" ? inner < entryX - 12 : inner > entryX + 12;
    if (roomy) return [[inner, n.y], [entryX, n.y], [entryX, edgeY]];
    const fromY = n.row === "t" ? n.y + n.h / 2 : n.y - n.h / 2;
    return [[entryX, fromY], [entryX, edgeY]];
  };

  const tracks = ROUTES.map(([from, to]) => {
    const pts: Pt[] = [...wire(from), [core.x, core.y], ...wire(to).reverse()];
    const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = lens.reduce((s, l) => s + l, 0) || 1;
    let acc = 0;
    const times = [0, ...lens.map((l) => (acc += l) / total)];
    const at = times[wire(from).length]; // the packet at the core's centre
    return { from, to, d: pathOf(pts), xs: pts.map((p) => p[0]), ys: pts.map((p) => p[1]), times, at };
  });

  return { compact, pad, fs, ms, headY, footTop, readH, tags, core, nodes, wire, tracks };
}

function InteropBlueprintBase() {
  const running = useLoopRunning();
  const [step, setStep] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 480, h: 560 });
  const gridId = `bp-grid-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % ROUTES.length), CYCLE);
    return () => window.clearTimeout(t);
  }, [running, step]);

  const L = useMemo(() => layout(size.w, size.h), [size.w, size.h]);
  const track = L.tracks[step];
  const live = (id: Net) => id === track.from || id === track.to;
  const { core } = L;

  return (
    <div
      role="img"
      aria-label="Live MBI interoperability blueprint: Zetrix, Polygon, Hyperledger Fabric and Quantum Chain exchange data through MBI Core, under ISO and GS1 standards, with end-to-end encryption and neutral routing."
      className="flex h-full min-h-[248px] flex-1 flex-col sm:min-h-[260px] rounded-[2rem] border border-line bg-surface p-3 shadow-diffuse sm:p-4"
    >
      <div ref={boxRef} className="relative min-h-0 flex-1">
        <svg
          viewBox={`0 0 ${size.w} ${size.h}`}
          width={size.w}
          height={size.h}
          className="absolute inset-0 size-full"
          aria-hidden
        >
          <defs>
            <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" className="stroke-ink/[0.06]" strokeWidth={1} />
            </pattern>
          </defs>

          {/* the sheet */}
          <rect x={0.5} y={0.5} width={size.w - 1} height={size.h - 1} rx={20} className="fill-canvas stroke-line" />
          <rect x={0.5} y={0.5} width={size.w - 1} height={size.h - 1} rx={20} fill={`url(#${gridId})`} />

          {/* head */}
          <text x={L.pad} y={L.headY} className="fill-muted font-mono" fontSize={L.ms} letterSpacing="0.06em">
            FIG. 01 · INTEROPERABILITY
          </text>
          <g transform={`translate(${size.w - L.pad} ${L.headY})`}>
            <text x={0} y={0} textAnchor="end" className="fill-accent font-mono" fontSize={L.ms} letterSpacing="0.06em">
              LIVE
            </text>
            <circle cx={-(L.ms * 0.66 * 4 + 12)} cy={-L.ms * 0.36} r={3.5} className="fill-accent" />
            <circle cx={-(L.ms * 0.66 * 4 + 12)} cy={-L.ms * 0.36} r={3.5} className="svg-breathe motion-loop fill-accent" />
          </g>

          {/* wires */}
          {NETS.map((id) => (
            <path
              key={id}
              d={pathOf(L.wire(id))}
              fill="none"
              className="stroke-ink/30"
              strokeWidth={1}
              strokeDasharray="3 5"
            />
          ))}

          {/* the route being carried, traced as the packet goes */}
          <AnimatePresence initial={false}>
            <motion.path
              key={`trace-${step}`}
              d={track.d}
              fill="none"
              className="stroke-accent"
              strokeWidth={1.5}
              strokeLinejoin="round"
              initial={running ? { pathLength: 0, opacity: 1 } : false}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
              transition={{ duration: TRAVEL, ease: "linear" }}
            />
          </AnimatePresence>

          {running ? (
            <motion.circle
              key={`packet-${step}`}
              r={4.5}
              className="fill-accent stroke-accent/20"
              strokeWidth={9}
              paintOrder="stroke"
              initial={{ cx: track.xs[0], cy: track.ys[0] }}
              animate={{ cx: track.xs, cy: track.ys }}
              transition={{ duration: TRAVEL, ease: "linear", times: track.times }}
            />
          ) : null}

          {/* MBI Core, drawn over the packet as it passes through */}
          <g transform={`translate(${core.x - core.w / 2} ${core.y - core.h / 2})`}>
            {running ? (
              <motion.rect
                key={`ring-${step}`}
                x={-5}
                y={-5}
                width={core.w + 10}
                height={core.h + 10}
                rx={16}
                fill="none"
                className="stroke-accent"
                strokeWidth={1}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0, 1, 0, 0] }}
                transition={{
                  duration: TRAVEL,
                  ease: "easeInOut",
                  times: [0, Math.max(0.01, track.at - 0.1), track.at, Math.min(0.99, track.at + 0.18), 1],
                }}
              />
            ) : null}
            <rect width={core.w} height={core.h} rx={12} className="fill-ink" />
            <text
              x={core.w / 2}
              y={core.h / 2 - (L.compact ? 1 : 2)}
              textAnchor="middle"
              className="fill-canvas font-sans"
              fontSize={L.compact ? 15 : 18}
              fontWeight={600}
              letterSpacing="-0.01em"
            >
              MBI
            </text>
            <text
              x={core.w / 2}
              y={core.h / 2 + (L.compact ? 13 : 16)}
              textAnchor="middle"
              className="fill-[#a3a3a8] font-mono"
              fontSize={L.compact ? 8.5 : 9.5}
              letterSpacing="0.08em"
            >
              CORE
            </text>
          </g>

          {/* the four networks */}
          {NETS.map((id) => {
            const n = L.nodes[id];
            const on = live(id);
            return (
              <g key={id} transform={`translate(${n.x} ${n.y - n.h / 2})`}>
                <rect
                  x={0.5}
                  y={0.5}
                  width={n.w - 1}
                  height={n.h - 1}
                  rx={9}
                  className={`fill-surface transition-[stroke] duration-300 ${on ? "stroke-accent/60" : "stroke-ink/20"}`}
                />
                <circle
                  cx={L.compact ? 11 : 14}
                  cy={n.h / 2}
                  r={2.75}
                  className={`transition-[fill] duration-300 ${on ? "fill-accent" : "fill-ink/25"}`}
                />
                <text
                  x={(L.compact ? 11 : 14) + 9}
                  y={n.h / 2 + L.fs * 0.36}
                  className="fill-ink font-sans"
                  fontSize={L.fs}
                  fontWeight={500}
                >
                  {n.name}
                </text>
              </g>
            );
          })}

          {/* foot: the route readout and the protocol tags, lit in turn as the packet crosses the core */}
          <text x={L.pad} y={L.footTop + L.fs} className="font-sans" fontSize={L.fs} fontWeight={500}>
            <tspan className="fill-muted font-mono" fontSize={L.ms} letterSpacing="0.06em">
              {`ROUTE ${String(step + 1).padStart(2, "0")}  `}
            </tspan>
            <tspan className="fill-ink">{`${NODES[track.from].name} → ${NODES[track.to].name}`}</tspan>
          </text>
          {L.tags.map((t) => (
            <g key={TAGS[t.i]} transform={`translate(${t.x} ${t.y})`}>
              <rect x={0.5} y={0.5} width={t.w - 1} height={t.h - 1} rx={t.h / 2} className="fill-surface stroke-ink/15" />
              {running ? (
                <motion.rect
                  key={`lit-${step}`}
                  x={0.5}
                  y={0.5}
                  width={t.w - 1}
                  height={t.h - 1}
                  rx={t.h / 2}
                  className="fill-accent-tint stroke-accent/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1, 1, 0] }}
                  transition={{
                    duration: TRAVEL + 0.6,
                    ease: "easeOut",
                    times: [0, Math.min(0.9, track.at * 0.8 + t.i * 0.06), Math.min(0.92, track.at * 0.8 + t.i * 0.06 + 0.04), 0.94, 1],
                  }}
                />
              ) : null}
              <text
                x={t.w / 2}
                y={t.h / 2 + L.ms * 0.36}
                textAnchor="middle"
                className="fill-graphite font-mono"
                fontSize={L.ms}
                letterSpacing="0.06em"
              >
                {TAGS[t.i]}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export const InteropBlueprint = memo(InteropBlueprintBase);
