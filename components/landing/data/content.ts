/**
 * Every word on the landing page, in one place. The client's copy is kept verbatim from the brief;
 * the few lines written for the page (section heads the brief leaves open, UI micro-labels) are marked.
 */

export const DOCS_URL = "https://malaysiablockchain.my/docs/";

export const nav = {
  brand: { short: "MBI", name: "Malaysia Blockchain Infrastructure", href: "/" },
  links: [
    { label: "Home", href: "/" },
    { label: "Marketplace", href: "/marketplace" },
    { label: "Documentation", href: DOCS_URL, external: true },
  ],
  signIn: { label: "Sign In", href: "/auth/login" },
  getStarted: { label: "Get Started", href: "/auth/register" },
} as const;

export const hero = {
  eyebrow: "National Trust Platform · MIMOS Berhad · MOSTI",
  titleLines: ["One Platform.", "Multiple Blockchains."],
  sub: "Build, connect and deploy trusted digital solutions through a neutral and interoperable blockchain infrastructure platform.",
  primary: { label: "Explore Marketplace", href: "/marketplace" },
  secondary: { label: "Get Started", href: "/auth/register" },
  trust: ["Open", "Neutral", "Blockchain Agnostic"],
  // the first screen's hard fact, from the brief (highlights 01, about 1)
  fact: "Aligned with the Malaysia Blockchain Roadmap 2021–2025",
} as const;

export const highlights = {
  coordinate: "02 / Highlights",
  title: "Platform highlights", // written for the page: the brief names the section Quick Highlights, its heading left open
  rows: [
    {
      index: "01",
      title: "National Initiative",
      body: "Spearheaded by MIMOS under the Ministry of Science, Technology and Innovation (MOSTI), aligned with Malaysia Blockchain Roadmap 2021–2025.",
      href: "#about",
      link: "About the MBI",
    },
    {
      index: "02",
      title: "Multi-blockchain",
      body: "Interoperability across multiple blockchain networks, enabling cross-chain communication and data exchange for a connected ecosystem.",
      href: "#adapter",
      link: "MBI Adapter",
    },
    {
      index: "03",
      title: "Secure & Verifiable",
      body: "Privacy-preserving data exchange with end-to-end encryption, ensuring verifiable and tamper-proof transactions across the network.",
      href: "#services",
      link: "Our Services",
    },
  ],
} as const;

export const about = {
  coordinate: "SEC // 03 · Overview",
  title: "About the MBI",
  // the statement that lights up word by word (word-highlight); the strong run turns to the accent
  lead: {
    before: "Discover how Malaysia Blockchain Infrastructure is transforming the nation's digital landscape through ",
    strong: "National Trust Platform as a Service",
    after: ".",
  },
  paragraphs: [
    "Malaysia Blockchain Infrastructure (MBI) is a national initiative spearheaded by MIMOS Berhad, aligned with the Malaysia Blockchain Roadmap 2021–2025 developed by the Ministry of Science, Technology and Innovation (MOSTI).",
    "It aims to catalyse Malaysia's digital advancement by fostering digital integration through a neutral, trusted, and unified blockchain infrastructure.",
    "Built with dedicated interface middleware, MBI is designed to interoperate with both local and international blockchains, adhering to mutually agreed interoperability standards.",
  ],
  pillarsTitle: "Why Malaysia Blockchain Infrastructure is the Right Choice", // the brief's "Why MBI is the Right Choice", the acronym spelt out
  pillars: [
    {
      title: "Transparency & Data Governance",
      body: "MBI ensures tamper-proof records to prevent corruption in public services.",
      icon: "scales",
    },
    {
      title: "Security & Compliance",
      body: "Ensures secure transactions with blockchain encryption and compliance standards.",
      icon: "shield",
    },
    {
      title: "Digital Economy",
      body: "Encourages fintech innovations like digital payments & asset tokenization.",
      icon: "coins",
    },
    {
      title: "Public Services",
      body: "Secure Digital ID for easier KYC (Know Your Customer) verification.",
      icon: "id",
    },
  ],
} as const;

export type NetworkId = "zetrix" | "polygon" | "quantum" | "fabric" | "other";

export const adapter = {
  coordinate: "04 / MBI Adapter",
  title: "Your Solution. Your Blockchain.",
  summary:
    "MBI provides a neutral infrastructure layer that enables organisations to connect and work with multiple blockchain networks through a unified platform — without being locked into a single provider.",
  spec: {
    label: "MBI Blockchain Provider includes",
    types: ["permissioned", "public", "enterprise", "specialised"],
    tail: "blockchain networks.",
  },
  points: [
    "Connect to Zetrix, Polygon, Hyperledger Fabric, and more",
    "Single integration point for multiple blockchain environments",
    "Standardised APIs reduce development complexity",
    "Blockchain-agnostic architecture for future flexibility",
  ],
  networks: [
    { id: "zetrix", name: "Zetrix", classification: "Public Layer-1" },
    { id: "polygon", name: "Polygon", classification: "EVM Scaling" },
    { id: "quantum", name: "Quantum Chain", classification: "Specialised" },
    { id: "fabric", name: "Hyperledger Fabric", classification: "Enterprise Permissioned" },
    { id: "other", name: "Other Networks", classification: "Custom Protocol" },
  ] as ReadonlyArray<{ id: NetworkId; name: string; classification: string }>,
} as const;

export const services = {
  coordinate: "05.1 / Services",
  title: "Our Services",
  intro:
    "Comprehensive blockchain solutions designed to power Malaysia's digital transformation. From infrastructure to applications, we provide everything you need to succeed.",
  docs: { label: "Read the documentation", href: DOCS_URL }, // the platform's own docs link (nav), offered where the services are
  capabilitiesCoordinate: "05.2 / Capabilities", // the services' second sheet: the index and two more modules
  capabilitiesTitle: "8 Core Capabilities", // the brief's own name for the list
  capabilities: [
    "Interoperability",
    "Business Process Management",
    "Smart Contracts Builder",
    "Governance",
    "Privacy",
    "Data Security",
    "Sandbox",
    "Standard Supported & Compliance",
  ],
} as const;

export type DossierEntry = {
  id: string;
  group: "product" | "partner";
  title: string;
  qualifier?: string;
  description: string;
  tags: readonly string[];
  logo?: string; // key in LOGOS
};

export const ecosystem = {
  coordinate: "06 / Ecosystem",
  title: "Ecosystem Products & Featured Partners", // the brief's own section name
  intro: "Six products and three featured partners in the MBI ecosystem.", // written for the page, counts from the brief
  groups: { product: "Products", partner: "Featured Partners" },
  entries: [
    {
      id: "trustvault",
      group: "product",
      title: "TrustVault",
      qualifier: "MBI Digital Asset",
      description:
        "A private blockchain network managing comprehensive digital assets including both physical and digital asset tracking. Supports commercial transactions, trade financing, letters of credit, cross-border payments, customs, regulations, and logistics. Enables government services by digitizing and streamlining various operations with enterprise-grade security in a controlled environment.",
      tags: ["Physical & Digital Assets", "Cross-Border Payments", "Trade Financing", "Government Services"],
    },
    {
      id: "tracechain",
      group: "product",
      title: "TraceChain",
      qualifier: "Mitrace",
      description:
        "An intelligent traceability platform leveraging GS1 global standards and blockchain technology to track products from manufacturer to retailer. Enables product owners, authorities, and consumers to verify authenticity, monitor product movement, and ensure regulatory compliance. Features real-time track and trace, status alerts for supply chain anomalies, and efficient information dissemination for product recalls. Successfully deployed for vaccine tracking and durian export authentication in Malaysia.",
      tags: ["GS1 Global Standard", "Real-Time Tracking", "Status Alerts", "Authenticity Verification"],
      logo: "mitrace",
    },
    {
      id: "zenithblox",
      group: "product",
      title: "ZenithBlox",
      description:
        "Bridging traditional finance with the decentralized future. ZenithBlox empowers financial institutions to evolve by streamlining blockchain integration, removing legacy barriers, and automating compliance. Solutions include BloxBlueprint for business process modeling, BPSC Compiler for smart contract automation, FrontierBlox Engine for real-time security, and Universal Adapters for legacy system integration.",
      tags: ["Legacy Integration", "Compliance Automation", "Smart Contract Generation", "Real-time Security"],
      logo: "zenithblox",
    },
    {
      id: "lumen",
      group: "product",
      title: "Lumen",
      description:
        "A Blockchain-as-a-Service platform built for public systems, designed for governments and enterprises. Lumen combines public-chain transparency with private-layer privacy, enabling secure records and real-time audits. Powers Digital Public Assets (DPA) by converting government records like budgets, permits, and IDs into immutable, verifiable digital assets while protecting sensitive details through encryption.",
      tags: ["Hybrid Architecture", "Immutable Ledger", "API-Ready Integration", "Public Transparency"],
      logo: "lumen",
    },
    {
      id: "proofeasy",
      group: "product",
      title: "ProofEasy",
      description:
        "A blockchain-powered verification platform that revolutionizes document and credential authentication. Eliminates fraud, reduces verification time from days to seconds, and provides immutable proof of authenticity for certificates, licenses, and critical documents. Trusted by government agencies, educational institutions, and enterprises to ensure data integrity and combat counterfeiting.",
      tags: ["Fraud Prevention", "Instant Verification", "Immutable Records", "Enterprise Grade"],
      logo: "proofeasy",
    },
    {
      id: "mycert",
      group: "product",
      title: "myCert",
      description:
        "An integrated digital certificate platform which evolves innovation to automate complex certificate processes. Streamlines certificate management through digital signing, eliminating time-consuming manual workflows.",
      tags: ["Digital Signing", "Certificate Management", "Process Automation", "Time Efficiency"],
      logo: "mycert",
    },
    {
      id: "zetrixai",
      group: "partner",
      title: "ZetrixAI",
      description:
        "Zetrix is a layer-1 public blockchain engineered to power enterprise and government-grade decentralised applications (dApps). Designed with scalability, interoperability, and regulatory compliance at its core, Zetrix serves as a foundational platform for cross-border digital services and digital asset ecosystems.",
      tags: ["Layer-1 Blockchain", "Scalability", "Regulatory Compliance", "Interoperability"],
      logo: "zetrix",
    },
    {
      id: "alhidayah",
      group: "partner",
      title: "Al-Hidayah",
      description:
        "Partnering with MBI positions Al-Hidayah to accelerate Shariah-compliant digital innovation by leveraging national-level blockchain infrastructure for Islamic finance, philanthropy, trade digitalization, and sustainable development. Strengthens trust and transparency across D-8 member nations while enabling compliant digital financial products and elevating Malaysia's leadership in the Islamic digital economy.",
      tags: ["Islamic Finance", "D-8 Collaboration", "Shariah Compliance", "Philanthropy & Trade"],
      logo: "alhidayah",
    },
    {
      id: "zanko",
      group: "partner",
      title: "Zanko",
      qualifier: "EITT",
      description:
        "Encode Integrated Tracking & Traceability (EITT) is an advanced track-and-trace solution combining proven traceability technologies with blockchain to deliver product visibility, authenticity, and operational efficiency. Offers customizable, modular features tailored to each user's needs while safeguarding data integrity and preventing counterfeiting.",
      tags: ["Product Visibility", "Authenticity Verification", "Customizable Features", "Counterfeiting Prevention"],
      logo: "zanko",
    },
  ] as ReadonlyArray<DossierEntry>,
} as const;

export const partnerships = {
  coordinate: "07.1 / Partnerships",
  title: "Partnership Opportunities",
  intro:
    "Join our ecosystem through strategic partnerships that drive innovation and growth in Malaysia's blockchain landscape.",
  tracks: [
    {
      index: "01",
      title: "Technology Partners",
      body: "Collaborate on blockchain infrastructure development, security protocols, and innovative solutions.",
      subTracks: ["App Partner", "BC Provider", "Tech Provider", "Academic Partner"],
    },
    {
      index: "02",
      title: "Business Partners",
      body: "Leverage MBI infrastructure to enhance your business operations and reach new markets.",
    },
    {
      index: "03",
      title: "Investment Partners",
      body: "Access funding opportunities through the Blockchain Startup Fund and venture partnerships.",
    },
  ],
  why: {
    title: "Why Partner with Us",
    items: [
      "Early access to cutting-edge blockchain infrastructure",
      "Visibility on Malaysia's national blockchain marketplace",
      "Co-development opportunities for innovative solutions",
      "Potential integration with government and enterprise systems",
      "Priority endorsement and support from MBI",
    ],
  },
  benefits: {
    title: "Partnership Benefits",
    items: [
      "Comprehensive API access to MBI blockchain platforms",
      "Dedicated technical support and integration assistance",
      "Branding and sponsorship opportunities at MBI events",
      "Co-marketing visibility across our network and channels",
      "Pilot project expertise and collaboration opportunities",
    ],
  },
  // the second sheet: why, what, the action and the directory
  benefitsCoordinate: "07.2 / Why partner",
  benefitsTitle: "Partner with MBI", // written for the page: the second sheet's heading over the brief's two lists
  // the tracks drawn as one map round MBI; the leaves are the brief's own words from each track
  map: {
    alt: "The three partnership tracks meet at MBI: Technology Partners as App Partner, BC Provider, Tech Provider and Academic Partner; Business Partners for business operations and new markets; Investment Partners through the Blockchain Startup Fund and venture partnerships.",
    branches: [
      { label: "Technology", leaves: ["App Partner", "BC Provider", "Tech Provider", "Academic Partner"] },
      { label: "Business", leaves: ["Business operations", "New markets"] },
      { label: "Investment", leaves: ["Blockchain Startup Fund", "Venture partnerships"] },
    ],
  },
  cta: { label: "Join Us", href: "/auth/register" },
  directoryTitle: "Partner Directory", // the brief's "Partner Directory Band"
  directory: [
    { name: "RightCliq", href: "https://rightcliqsolutions.com/", logo: "rightcliq" },
    { name: "BayaniChain", href: "https://byc.ventures/", logo: "bayani" },
    { name: "ZenithBlox", href: "https://zenithblox.com/", logo: "zenithblox" },
    { name: "Zetrix", href: "https://www.zetrix.com/", logo: "zetrix" },
    { name: "Zanko", href: "https://www.zanko.com.my/", logo: "zanko" },
    { name: "MIMOS", href: "https://www.mimos.my/", logo: "mimos" },
    { name: "Mitrace", href: "https://www.mimos.my/mimos-intelligent-traceability-platform-mi-trace/", logo: "mitrace" },
    { name: "Al-Hidayah Group", href: "https://alhidayahgroup.com.my/", logo: "alhidayah" },
    { name: "EITT", href: "https://www.zanko.com.my/eitt-details.html", logo: "eitt" },
    { name: "UNIMY", href: "https://www.unimy.edu.my/", logo: "unimy" },
    { name: "ENI", href: "https://eni.top/", logo: "eni" },
  ],
} as const;

export const footer = {
  close: {
    title: "Start building on MBI", // written for the page: the close's heading
    line: "One platform for multiple blockchains, spearheaded by MIMOS Berhad under MOSTI.", // composed from the brief's facts
    cta: { label: "Get Started", href: "/auth/register" },
  },
  brand:
    "Malaysia Blockchain Infrastructure (MBI) is a national initiative spearheaded by MIMOS under MOSTI to deliver a neutral, secure, and interoperable blockchain infrastructure.",
  columns: [
    {
      title: "About",
      links: [
        { label: "About MBI", href: "/about/why-mbi" },
        { label: "Vision & Mission", href: "/about/vision-mission" },
        { label: "National Significance", href: "/about/national-significance" },
        { label: "Partnerships", href: "/about/partnerships" },
      ],
    },
    {
      title: "Platform",
      links: [
        { label: "Marketplace", href: "/marketplace" },
        { label: "MBI Adapter", href: "/adapter" },
        { label: "Documentation", href: DOCS_URL, external: true },
      ],
    },
    {
      title: "Support & Contact",
      links: [
        { label: "Contact Us", href: "/contact-us" },
        { label: "FAQ", href: "/faq" },
      ],
    },
  ],
  contact: {
    phone: { label: "+603-8995 5058", href: "tel:+60389955058" },
    email: { label: "mbiconnect@mimos.my", href: "mailto:mbiconnect@mimos.my" },
    youtube: { label: "YouTube", href: "https://www.youtube.com/@MYBlockchainInfrastucture" },
  },
  legalTail: "Malaysia Blockchain Infrastructure. Spearheaded by MIMOS Berhad. All Rights Reserved.",
  trademarks: "Product names and logos are trademarks of their owners.",
} as const;
