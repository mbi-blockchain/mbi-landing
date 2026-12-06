"use client";

import { useTransition } from "react";
import { catchError, type ErrorInfo } from "next/error";
import { ArrowClockwiseIcon, WarningOctagonIcon } from "@phosphor-icons/react";

function CatalogErrorPanel({ error, retry }: { error: unknown; retry: () => void }) {
  const [pending, startTransition] = useTransition();
  // a production server error carries a digest (its id in the server log), never its message
  const digest =
    typeof error === "object" && error !== null && "digest" in error && typeof error.digest === "string" ? error.digest : null;

  return (
    <div className="wrap mt-10 md:mt-14">
      <div role="alert" className="grid gap-6 rounded-2xl border border-line bg-surface p-6 shadow-diffuse sm:p-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-8">
          <p className="mono-label flex items-center gap-2.5 text-[11px] text-graphite">
            <WarningOctagonIcon weight="light" size={16} aria-hidden className="text-ink" />
            ERR // Directory unavailable
          </p>
          <h2 className="mt-4 text-[clamp(24px,1.4vw+16px,32px)] leading-[1.1] font-medium tracking-[-0.03em] text-ink">
            The directory did not load
          </h2>
          <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.65] text-graphite">
            The marketplace service did not answer, so no listing can be shown right now. Try again in a moment.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:justify-end">
          <button
            type="button"
            disabled={pending}
            onClick={() => startTransition(() => retry())}
            className="btn btn-ink disabled:cursor-progress disabled:opacity-70"
          >
            <ArrowClockwiseIcon weight="light" size={16} aria-hidden />
            {pending ? "Retrying" : "Retry"}
          </button>
          {digest ? <p className="font-mono text-[11px] text-muted">Ref {digest}</p> : null}
        </div>
      </div>
    </div>
  );
}

function CatalogError(_props: Record<string, unknown>, { error, retry }: ErrorInfo) {
  return <CatalogErrorPanel error={error} retry={retry} />;
}

/**
 * The catalog's own error boundary: when the backend fails, the panel takes the catalog's place and the
 * rest of the page stands. Retry fetches the catalog again on the server and re-renders it.
 */
export const CatalogBoundary = catchError(CatalogError);
