"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import { pad2, type CatalogItem } from "@/lib/marketplace";
import { ProductLogo } from "./product-logo";

/**
 * A listing in the index: its number, the product and company, its first category, the price range and
 * Inspect, the button that opens the specification sheet (a press anywhere on the row does too); it presses
 * to 0.98.
 */
export function ProductIndexRow({
  item,
  index,
  seed,
  onInspect,
}: {
  item: CatalogItem;
  index: number;
  seed: boolean;
  onInspect: (id: string) => void;
}) {
  const inspect = () => onInspect(item.product_id);
  return (
    <article className="group relative grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-4 rounded-xl px-2 py-4 transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] sm:grid-cols-[2.25rem_minmax(0,1.5fr)_minmax(0,1fr)_auto] sm:gap-x-5 lg:grid-cols-[2.25rem_minmax(0,1.35fr)_minmax(0,0.95fr)_minmax(0,1.25fr)_auto]">
      <span className="font-mono text-[12px] text-muted tabular-nums">{pad2(index + 1)}</span>

      <div className="flex min-w-0 items-center gap-3.5">
        <ProductLogo name={item.product_name} src={item.product_logo_url} size="sm" />
        <div className="min-w-0">
          <h3 className="truncate text-[16px] leading-snug font-medium tracking-[-0.01em] text-ink">{item.product_name}</h3>
          <p className="truncate text-[13px] text-graphite">{item.company_name}</p>
          {/* the range under the name until the row has a column for it */}
          <p data-assumed={seed || undefined} className="mt-1 font-mono text-[12px] text-ink lg:hidden">
            {item.priceLabel}
          </p>
        </div>
      </div>

      <p className="hidden truncate font-mono text-[11px] tracking-[0.06em] text-graphite uppercase sm:block">
        {item.categoryList[0]}
      </p>

      <p data-assumed={seed || undefined} className="hidden font-mono text-[13px] text-ink lg:block">
        {item.priceLabel}
      </p>

      <button
        type="button"
        onClick={inspect}
        aria-haspopup="dialog"
        aria-label={`Inspect Specs for ${item.product_name}`}
        className="btn btn-secondary md:btn-sm relative z-20 gap-1.5 px-3.5 group-hover:border-ink/40 group-hover:bg-ink/4"
      >
        Inspect
        <ArrowRightIcon weight="light" size={14} aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5" />
      </button>

      {/* a press anywhere on the row opens the sheet too; keyboards and screen readers use the button */}
      <div aria-hidden onClick={inspect} className="absolute inset-0 z-10 cursor-pointer rounded-xl" />
    </article>
  );
}
