import type { ReactNode } from "react";

/** Monospace sheet coordinate, the page's technical-specification margin note ("04 / MBI Adapter"). */
export function Coordinate({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mono-label text-muted ${className}`}>{children}</p>;
}

/** The section's h2 at the one h2 size. */
export function SectionTitle({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`text-[length:var(--t-h2)] leading-[1.02] font-medium tracking-[-0.035em] text-ink ${className}`}>
      {children}
    </h2>
  );
}

type SectionHeadProps = {
  id: string;
  coordinate: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
};

/** Coordinate, the section's one h2 and an optional intro, stacked on the left line. */
export function SectionHead({ id, coordinate, title, intro, className = "" }: SectionHeadProps) {
  return (
    <div className={`max-w-[46rem] ${className}`}>
      <Coordinate>{coordinate}</Coordinate>
      <SectionTitle id={id} className="mt-4">
        {title}
      </SectionTitle>
      {intro ? <p className="mt-5 max-w-[60ch] text-[length:var(--t-lead)] leading-[1.55] text-graphite">{intro}</p> : null}
    </div>
  );
}
