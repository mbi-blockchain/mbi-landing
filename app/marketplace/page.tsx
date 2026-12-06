/*
  PLAN
  Kind: software (page type software, site-kind software, from the layout). What is sold: blockchain
  products and infrastructure services listed on the national marketplace, each by its own provider; buyers
  are agencies and enterprises in Malaysia. Main action: Inspect Specs (a listing's sheet), then Get Started
  (an MBI account, to subscribe); second: Contact Sales.
  Deal: the landing's, kept so the two pages read as one site: the brief's palette (alabaster #F8F8F6,
  obsidian #111214, one emerald #047857, the sovereign trust green), Geist and Geist Mono, buttons solid,
  footer-dark with close-type. Moment: pinned-chapters (moments.mjs pick, seed c03dbab0) in #how-it-works (02 / Procurement):
  the three steps of buying move beside one frame that shows the marketplace's own screens.
  Voice: technical-dry, exact, institutional; the brief's header copy verbatim.
  Screens at 1440x900: #catalog is free (the directory's head over the live catalog; a directory grows
  with its listings, about two screens with seven) · #how-it-works 2 (one held screen of scroll) ·
  footer.closing 1.

  Server Components for the page, the head, the section and the close; the listings arrive through one
  async Server Component under Suspense (the skeleton while a backend answers, an error panel with Retry
  when it fails). Client leaves only where the visitor acts: the shell (search, categories, sort, view),
  the cards and rows, and the specification sheet.
*/
import type { Metadata } from "next";
import { Suspense } from "react";
import { preload, preloadModule } from "react-dom";
import { SiteHeader } from "@/components/landing/header/site-header";
import { SiteFooter } from "@/components/landing/footer/site-footer";
import { MomentsLoader } from "@/components/landing/moments-loader";
import { MarketplaceHeader } from "@/components/marketplace/marketplace-header";
import { Catalog } from "@/components/marketplace/catalog";
import { CatalogBoundary } from "@/components/marketplace/catalog-boundary";
import { CatalogSkeleton } from "@/components/marketplace/marketplace-skeleton";
import { HowItWorks } from "@/components/marketplace/how-it-works";

const TITLE = "MBI Marketplace: blockchain products and services for organisations in Malaysia";
const DESCRIPTION =
  "Browse the verified products and infrastructure services listed on Malaysia Blockchain Infrastructure, compare plans in RM, and subscribe through an MBI account.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/marketplace" },
  // nested objects replace the layout's whole: every field is given again
  openGraph: {
    type: "website",
    url: "/marketplace",
    siteName: "Malaysia Blockchain Infrastructure",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_MY",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function MarketplacePage() {
  // the dealt moment's files, fetched with the page instead of after hydration
  preloadModule("/assets/moments/pinned-chapters/moment.js");
  preload("/assets/moments/pinned-chapters/moment.css", { as: "style" });

  return (
    <>
      <SiteHeader current="/marketplace" skipTo="marketplace-main" />
      <main id="marketplace-main">
        <section
          id="catalog"
          aria-labelledby="marketplace-title"
          data-enter
          data-screen="free"
          className="bp-frame relative pt-[calc(var(--nav)+32px)] pb-(--padb) md:pt-[calc(var(--nav)+56px)]"
        >
          <MarketplaceHeader />
          <CatalogBoundary>
            <Suspense fallback={<CatalogSkeleton />}>
              <Catalog />
            </Suspense>
          </CatalogBoundary>
        </section>
        <HowItWorks />
      </main>
      <SiteFooter coordinate="03 / Get started" titleId="marketplace-close-title" />
      <MomentsLoader />
    </>
  );
}
