/*
  PLAN
  Kind: software (page type software, site-kind software). What is sold: a national, neutral
  multi-blockchain infrastructure platform (MBI, by MIMOS Berhad under MOSTI); buyers are agencies,
  enterprises and builders. Main action: Explore Marketplace; second: Get Started.
  Deal: palette from the brief (alabaster #F8F8F6, obsidian #111214, one emerald #047857: a
  sovereign, institutional green that reads as trust, never fintech neon) through `start.mjs brand`;
  type geist (Geist + Geist Mono); hero split, text left 60 / live visual right 40; footer-dark,
  close-type, rhythm surface-pairs (the adapter on white), buttons solid (the brief overrides the
  dealt tonal); moments word-highlight (#about) and iris-opens (#adapter).
  Screens at 1440x900: 01 hero 1 · 02 highlights 1 · 03 about 1 · 04 adapter 1 ·
  05.1 services 1 · 05.2 capabilities 1 · 06 ecosystem 1 · 07.1 partnerships 1 ·
  07.2 partner-benefits 1 · 08 footer.closing 1. The brief's Services and Partnerships each run as
  two sheets with their own h2, so no section passes two screens on a phone (layout-v4: a long
  feature grid is split, never shrunk). One diagram (the partnership map, 07.1).

  Server Components throughout; client leaves only where something moves or is chosen:
  interop blueprint, topology inspector, services modules, ecosystem dossier, partnership map,
  mobile nav, motion switch, and the loader that starts the moments after hydration.
*/
import { SiteHeader } from "@/components/landing/header/site-header";
import { Hero } from "@/components/landing/hero/hero";
import { Highlights } from "@/components/landing/highlights/highlights";
import { About } from "@/components/landing/about/about";
import { Adapter } from "@/components/landing/adapter/adapter";
import { Services } from "@/components/landing/services/services";
import { Ecosystem } from "@/components/landing/ecosystem/ecosystem";
import { Partnerships } from "@/components/landing/partnerships/partnerships";
import { SiteFooter } from "@/components/landing/footer/site-footer";
import { MomentsLoader } from "@/components/landing/moments-loader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <Adapter />
        <Services />
        <Ecosystem />
        <Partnerships />
      </main>
      <SiteFooter />
      <MomentsLoader />
    </>
  );
}
