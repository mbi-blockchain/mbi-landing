"use client";

import Link from "next/link";
import { useId, useLayoutEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowClockwiseIcon, ArrowRightIcon, CheckIcon, WarningCircleIcon, XIcon } from "@phosphor-icons/react";
import { CONTACT_SALES, formatRM, pad2, type CatalogItem, type FullProductResponse } from "@/lib/marketplace";
import { nav } from "@/components/landing/data/content";
import { ProductLogo } from "./product-logo";
import { SpecSheetSkeleton } from "./marketplace-skeleton";
import { useFullProduct } from "./use-full-product";
import { spring } from "./motion";


/** One numbered section of the sheet: its number and title over a hairline. */
function Section({ n, title, id, children }: { n: number; title: string; id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-10 border-t border-line pt-6">
      <h3 id={id} className="flex items-baseline gap-3 text-[18px] leading-snug font-medium tracking-[-0.01em] text-ink">
        <span className="font-mono text-[12px] font-normal tracking-[0.06em] text-muted">{pad2(n)}</span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const None = ({ children }: { children: ReactNode }) => <p className="text-[14px] text-muted">{children}</p>;

/** The sheet's five sections, from the full record (GET /products/full/:id). */
function SheetBody({ data, fallback, seed, uid }: { data: FullProductResponse; fallback: string; seed: boolean; uid: string }) {
  return (
    <>
      <Section n={1} title="Overview" id={`${uid}-overview`}>
        <p className="max-w-[62ch] text-[15px] leading-[1.7] text-graphite">{data.description || fallback}</p>
      </Section>

      <Section n={2} title="Pricing Plans" id={`${uid}-plans`}>
        {data.product_plans.length ? (
          <ul className="divide-y divide-line border-y border-line">
            {data.product_plans.map((plan) => (
              <li key={plan.plan_id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5">
                <span className="text-[15px] font-medium text-ink">{plan.name}</span>
                <span data-assumed={seed || undefined} className="font-mono text-[15px] text-ink">
                  {formatRM(plan.price)}
                  <span className="text-[12px] text-muted"> / month</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <None>Plans are quoted on request: Contact Sales for this listing&apos;s pricing.</None>
        )}
      </Section>

      <Section n={3} title="Key Highlights" id={`${uid}-highlights`}>
        {data.highlights.length ? (
          <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {data.highlights.map((highlight) => (
              <li
                key={highlight.product_highlight_id}
                className="flex items-start gap-3 bg-surface px-4 py-3.5 text-[14px] leading-snug text-ink sm:odd:last:col-span-2"
              >
                <CheckIcon weight="bold" size={14} aria-hidden className="mt-0.5 shrink-0 text-accent" />
                {highlight.highlight_text}
              </li>
            ))}
          </ul>
        ) : (
          <None>No highlights listed yet.</None>
        )}
      </Section>

      <Section n={4} title="Core Features" id={`${uid}-features`}>
        {data.features.length ? (
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {data.features.map((feature, i) => (
              <li key={feature.slug} className="border-t border-line pt-4">
                <p className="font-mono text-[11px] tracking-[0.06em] text-muted">F.{pad2(i + 1)}</p>
                <h4 className="mt-2 text-[15px] leading-snug font-medium text-ink">{feature.title}</h4>
                {feature.desc ? <p className="mt-1.5 text-[14px] leading-[1.6] text-graphite">{feature.desc}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <None>No features listed yet.</None>
        )}
      </Section>

      <Section n={5} title="Business Benefits" id={`${uid}-benefits`}>
        {data.benefits.length ? (
          <ol className="space-y-5">
            {data.benefits.map((benefit, i) => (
              <li key={benefit.product_benefit_id} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
                <span className="pt-0.5 font-mono text-[12px] text-accent-deep">{pad2(i + 1)}</span>
                <div>
                  <h4 className="text-[15px] leading-snug font-medium text-ink">{benefit.title}</h4>
                  {benefit.description ? <p className="mt-1 text-[14px] leading-[1.6] text-graphite">{benefit.description}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <None>No benefits listed yet.</None>
        )}
      </Section>
    </>
  );
}

function SheetError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="mt-10 rounded-2xl border border-line bg-canvas p-6">
      <div className="flex items-start gap-4">
        <WarningCircleIcon weight="light" size={22} aria-hidden className="mt-0.5 shrink-0 text-ink" />
        <div>
          <p className="text-[16px] font-medium text-ink">The specification sheet did not load</p>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-graphite">
            The marketplace service did not answer. Try again, or ask sales for the full sheet.
          </p>
          <button type="button" onClick={onRetry} className="btn btn-ink btn-sm mt-5">
            <ArrowClockwiseIcon weight="light" size={15} aria-hidden />
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * The specification sheet: a modal <dialog> whose panel springs in from the right. The browser holds the
 * focus inside it, makes the page under it inert and gives the focus back to the listing on close; Escape,
 * the close button and a click beside the panel all close it (after the panel has slid out). The summary
 * the catalog already holds fills the head at once; the sections wait on the full record.
 */
export function ProductSpecDrawer({
  item,
  open,
  seed,
  onClose,
  onClosed,
}: {
  item: CatalogItem | null;
  open: boolean;
  seed: boolean;
  /** asks the sheet to close: the panel slides out */
  onClose: () => void;
  /** the panel is gone and the dialog closed */
  onClosed: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const titleId = `${uid}-title`;
  const sheet = useFullProduct(item?.product_id ?? null);

  // into the top layer in the same commit that renders the panel, so the browser can focus its close button
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  // out of it at once when the page is hidden by a navigation (the route stays mounted) or unmounted
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const shown = open && item;

  return (
    <dialog
      ref={dialogRef}
      data-spec-sheet
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      // overflow: clip, never hidden: focusing the close button while the panel is still off to the right
      // must not scroll the dialog sideways
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-clip bg-transparent p-0 text-ink backdrop:bg-transparent"
    >
      <AnimatePresence
        onExitComplete={() => {
          dialogRef.current?.close();
          onClosed();
        }}
      >
        {shown ? (
          <motion.div
            key="scrim"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
          />
        ) : null}
        {shown ? (
          <motion.div
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={spring}
            className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col border-l border-line bg-surface shadow-[-32px_0_64px_-32px_rgba(17,18,20,0.28)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line py-2.5 pr-3 pl-5 sm:pr-5 sm:pl-8">
              <p className="min-w-0 truncate font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
                Spec sheet <span aria-hidden>/</span> <span className="text-ink">{item.product_name}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close the specification sheet"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-ink transition-[background-color,transform] duration-150 hover:bg-ink/5 active:scale-[0.96]"
              >
                <XIcon weight="light" size={18} aria-hidden />
              </button>
            </div>

            <div aria-busy={sheet.loading || undefined} className="flex-1 overflow-y-auto overscroll-contain px-5 pt-8 pb-12 sm:px-8">
              <div className="flex items-start justify-between gap-6">
                <ProductLogo name={item.product_name} src={item.product_logo_url} size="lg" active={false} />
                <p className="inline-flex items-center gap-2 rounded-full bg-accent-tint px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-accent-deep uppercase">
                  <span aria-hidden className="breathe-dot" />
                  Active
                </p>
              </div>
              <h2 id={titleId} className="mt-6 text-[clamp(28px,2.4vw+8px,36px)] leading-[1.05] font-medium tracking-[-0.03em] text-ink">
                {item.product_name}
              </h2>
              <p className="mt-1.5 text-[15px] text-graphite">{item.company_name}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.categoryList.map((category) => (
                  <li key={category} className="rounded-full border border-stone-200 px-2.5 py-1 font-mono text-[11px] leading-none text-graphite">
                    {category}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-xl border border-line bg-canvas px-4 py-3.5">
                <p className="mono-label text-[11px] text-muted">Starting from</p>
                <p data-assumed={seed || undefined} className="mt-1 font-mono text-[17px] leading-snug text-ink sm:text-[18px]">
                  {item.priceLabel}
                </p>
              </div>

              {sheet.data ? (
                <SheetBody data={sheet.data} fallback={item.description} seed={seed} uid={uid} />
              ) : sheet.error ? (
                <SheetError onRetry={sheet.retry} />
              ) : (
                <SpecSheetSkeleton />
              )}
            </div>

            <div className="border-t border-line bg-surface px-5 py-4 sm:px-8">
              <p className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">Subscriptions run through an MBI account</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Link href={nav.getStarted.href} prefetch={false} className="btn btn-ink">
                  {nav.getStarted.label}
                  <ArrowRightIcon weight="light" size={16} aria-hidden className="btn-arrow" />
                </Link>
                <Link href={CONTACT_SALES.href} prefetch={false} className="btn btn-secondary">
                  {CONTACT_SALES.label}
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </dialog>
  );
}
