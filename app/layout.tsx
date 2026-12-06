import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Geist for display and text (never Inter), Geist Mono for the sheet's coordinates and labels
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://malaysiablockchain.my";
const TITLE = "MBI: Malaysia's national blockchain infrastructure platform";
const DESCRIPTION =
  "Malaysia Blockchain Infrastructure (MBI) is the national trust platform spearheaded by MIMOS Berhad under MOSTI: one neutral, interoperable platform to build, connect and deploy on multiple blockchains.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Malaysia Blockchain Infrastructure",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Malaysia Blockchain Infrastructure",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_MY",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  // the page's kind, as the design system declares it
  other: { "page-type": "software", "site-kind": "software" },
};

export const viewport: Viewport = {
  themeColor: "#F8F8F6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// before first paint: the hero's one entrance, the visitor's motion choice, the moments' safety timer
const HEAD_ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const HEAD_MOTION =
  "try{if(localStorage.getItem('mbi-motion')==='paused')document.documentElement.setAttribute('data-motion-paused','')}catch(e){}";
const HEAD_MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // the head scripts add classes before hydration, hence suppressHydrationWarning on <html> only
    <html lang="en" data-type="software" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_MOTION }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_MOMENTS }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <link rel="modulepreload" href="/assets/moments/iris-opens/moment.js" />
      </head>
      {/* the skip link is the header's first child (components/landing/header/site-header.tsx) */}
      <body>{children}</body>
    </html>
  );
}
