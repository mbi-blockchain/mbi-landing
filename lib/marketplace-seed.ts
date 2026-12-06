import type { FullProductResponse, Product } from "./marketplace";

/*
  The marketplace's seed: the seven MBI ecosystem products, served when NEXT_PUBLIC_API_URL is not set.
  Names, companies, categories and descriptions come from the client's ecosystem copy (the landing's
  components/landing/data/content.ts). EVERY PRICE AND PLAN HERE IS ILLUSTRATIVE: the client has not
  published marketplace pricing, so the RM figures and plan names are placeholders for the backend's own,
  and the page marks them data-assumed while it shows seed data.

  The rows mix the formats the backend is known to send (categories as a JSON array string or a
  comma-separated string, "&" for "and", any case; prices with or without separators; status in any
  case), so the seed exercises the same parsing as the live API.
*/

export const SEED_PRODUCTS: Product[] = [
  {
    product_id: "trustvault",
    product_name: "TrustVault",
    description:
      "A private blockchain network for physical and digital asset tracking, trade financing, letters of credit and cross-border payments, with government services run in a controlled environment.",
    categories: '["Digital Asset Management","Payment and Settlement","Security and Compliance"]',
    company_name: "MIMOS Berhad",
    min_price: "2500",
    max_price: "18000",
    status: "ACTIVE",
    product_logo_url: null,
  },
  {
    product_id: "tracechain",
    product_name: "TraceChain",
    description:
      "Mitrace, an intelligent traceability platform on GS1 global standards and blockchain: track products from manufacturer to retailer and verify their authenticity.",
    categories: "Supply Chain, Interoperability",
    company_name: "MIMOS Berhad",
    min_price: "1,200.00",
    max_price: "6,800.00",
    status: "active",
    product_logo_url: "/logos/mitracelogo.png",
  },
  {
    product_id: "zenithblox",
    product_name: "ZenithBlox",
    description:
      "Blockchain integration for financial institutions: business process modelling, smart contract generation, real-time security and adapters for legacy systems, with compliance automated.",
    categories: '["Smart Contract Platform","Blockchain Infrastructure","Security & Compliance"]',
    company_name: "ZenithBlox Technologies",
    min_price: "4000",
    max_price: "22000",
    status: "ACTIVE",
    product_logo_url: "/logos/zenithblox.svg",
  },
  {
    product_id: "lumen",
    product_name: "Lumen",
    description:
      "Blockchain-as-a-Service for governments and enterprises: public-chain transparency with private-layer privacy, for secure records and real-time audits.",
    categories: "Blockchain Platform, DAO & Governance, Identity & KYC",
    company_name: "Lumen Digital Systems",
    min_price: "RM 3,500",
    max_price: "RM 15,000",
    status: " Active ",
    product_logo_url: "/logos/lumen.avif",
  },
  {
    product_id: "proofeasy",
    product_name: "ProofEasy",
    description:
      "Blockchain verification for certificates, licences and critical documents: proof of authenticity in seconds, for agencies, institutions and enterprises.",
    categories: '["Identity and KYC","Security and Compliance"]',
    company_name: "ProofEasy Sdn Bhd",
    min_price: "800",
    max_price: "4500",
    status: "ACTIVE",
    product_logo_url: "/logos/proofeasy.png",
  },
  {
    product_id: "mycert",
    product_name: "myCert",
    description:
      "An integrated digital certificate platform that automates certificate processes through digital signing and ends time-consuming manual workflows.",
    categories: "identity and kyc, developer tools",
    company_name: "MIMOS Berhad",
    min_price: "600",
    max_price: "3200",
    status: "Active",
    product_logo_url: "/logos/myCert.png",
  },
  {
    product_id: "eitt",
    product_name: "EITT",
    description:
      "Encode Integrated Tracking & Traceability: track and trace with blockchain for product visibility, authenticity and operational efficiency, in modules chosen for each user.",
    categories: '["supply chain","Data & Analytics"]',
    company_name: "Zanko Sdn Bhd",
    min_price: "1500",
    max_price: "7500",
    status: "ACTIVE",
    product_logo_url: "/logos/eittlogo.png",
  },
];

const plans = (id: string, rows: [string, number][]) =>
  rows.map(([name, price], i) => ({ plan_id: `${id}-plan-${i + 1}`, name, price }));
const highlights = (id: string, rows: string[]) =>
  rows.map((highlight_text, i) => ({ product_highlight_id: `${id}-hl-${i + 1}`, highlight_text }));
const benefits = (id: string, rows: [string, string][]) =>
  rows.map(([title, description], i) => ({ product_benefit_id: `${id}-bn-${i + 1}`, title, description }));

export const SEED_FULL_PRODUCTS: Record<string, FullProductResponse> = {
  trustvault: {
    product_id: "trustvault",
    product_name: "TrustVault",
    company_name: "MIMOS Berhad",
    description:
      "A private blockchain network managing comprehensive digital assets, including both physical and digital asset tracking. It supports commercial transactions, trade financing, letters of credit, cross-border payments, customs, regulations and logistics, and digitises government services with enterprise-grade security in a controlled environment.",
    product_plans: plans("trustvault", [
      ["Pilot", 2500],
      ["Enterprise", 8500],
      ["Government", 18000],
    ]),
    highlights: highlights("trustvault", [
      "Physical and digital asset tracking on one ledger",
      "Trade financing and letters of credit",
      "Cross-border payments between commercial parties",
      "Customs, regulatory and logistics records",
      "A private, permissioned network",
      "Enterprise-grade security in a controlled environment",
    ]),
    features: [
      { slug: "asset-registry", title: "Asset registry", desc: "Register physical and digital assets and follow each one through every change of hands." },
      { slug: "trade-finance", title: "Trade finance workflows", desc: "Letters of credit and trade financing documents move between the parties on one shared record." },
      { slug: "cross-border-payments", title: "Cross-border payments", desc: "Settle commercial transactions between parties in different jurisdictions, each step recorded." },
      { slug: "government-services", title: "Government service records", desc: "Customs, permit and regulatory steps are digitised, so agencies work from the same verified data." },
    ],
    benefits: benefits("trustvault", [
      ["Fewer reconciliation steps", "Every party reads the same transaction record, so trade documents need no manual matching."],
      ["Controlled access", "The private network keeps participation and data visibility under the operator's rules."],
      ["Audit-ready history", "Each asset movement and payment is timestamped and cannot be altered after the fact."],
    ]),
  },
  tracechain: {
    product_id: "tracechain",
    product_name: "TraceChain",
    company_name: "MIMOS Berhad",
    description:
      "Mitrace is an intelligent traceability platform built on GS1 global standards and blockchain technology that tracks products from manufacturer to retailer. Product owners, authorities and consumers can verify authenticity, monitor product movement and ensure regulatory compliance, with real-time track and trace, status alerts for supply chain anomalies and efficient information dissemination for product recalls. It has been deployed for vaccine tracking and durian export authentication in Malaysia.",
    product_plans: plans("tracechain", [
      ["Starter", 1200],
      ["Business", 3500],
      ["Enterprise", 6800],
    ]),
    highlights: highlights("tracechain", [
      "Built on GS1 global standards",
      "Real-time track and trace",
      "Status alerts for supply chain anomalies",
      "Recall information sent along the chain",
      "Authenticity checks for consumers and authorities",
      "Deployed for vaccine tracking and durian exports",
    ]),
    features: [
      { slug: "gs1-identifiers", title: "GS1 product identifiers", desc: "Products carry GS1 barcodes and identifiers, so existing packaging and scanners keep working." },
      { slug: "track-and-trace", title: "Real-time track and trace", desc: "Follow each batch from manufacturer to retailer as it is scanned at every handover." },
      { slug: "status-alerts", title: "Status alerts", desc: "Flag shipments that stall, change route or break their handling rules." },
      { slug: "recalls", title: "Recall dissemination", desc: "Reach every holder of an affected batch with recall information in one step." },
    ],
    benefits: benefits("tracechain", [
      ["Proof of origin for exports", "Buyers abroad can check where a product came from, as Malaysian durian exporters do."],
      ["Faster recalls", "Knowing where every batch sits shortens the time it takes to pull affected stock."],
      ["Regulatory compliance", "Authorities see the same movement records as the product owner."],
    ]),
  },
  zenithblox: {
    product_id: "zenithblox",
    product_name: "ZenithBlox",
    company_name: "ZenithBlox Technologies",
    description:
      "ZenithBlox bridges traditional finance and decentralised systems. It helps financial institutions bring blockchain into their operations by streamlining integration, removing legacy barriers and automating compliance. Its solutions include BloxBlueprint for business process modelling, the BPSC Compiler for smart contract automation, the FrontierBlox Engine for real-time security and Universal Adapters for legacy system integration.",
    product_plans: plans("zenithblox", [
      ["Team", 4000],
      ["Institution", 12000],
      ["Enterprise", 22000],
    ]),
    highlights: highlights("zenithblox", [
      "BloxBlueprint business process modelling",
      "Smart contracts compiled from process models",
      "FrontierBlox Engine for real-time security",
      "Universal Adapters for legacy core systems",
      "Compliance checks automated in the workflow",
      "Built for banks and financial institutions",
    ]),
    features: [
      { slug: "bloxblueprint", title: "BloxBlueprint", desc: "Model a business process visually before any contract code exists." },
      { slug: "bpsc-compiler", title: "BPSC Compiler", desc: "Compile the modelled process into smart contracts ready for deployment." },
      { slug: "frontierblox-engine", title: "FrontierBlox Engine", desc: "Monitor transactions in real time and stop the ones that break policy." },
      { slug: "universal-adapters", title: "Universal Adapters", desc: "Connect core banking and other legacy systems to the chain through one interface." },
    ],
    benefits: benefits("zenithblox", [
      ["Shorter integration projects", "Process models compile to contracts, so less code is written and reviewed by hand."],
      ["Compliance in the workflow", "Rules are checked as transactions run, long before the audit."],
      ["Existing systems stay in place", "Adapters connect legacy platforms where they are, with no replacement project."],
    ]),
  },
  lumen: {
    product_id: "lumen",
    product_name: "Lumen",
    company_name: "Lumen Digital Systems",
    description:
      "A Blockchain-as-a-Service platform built for public systems, designed for governments and enterprises. Lumen combines public-chain transparency with private-layer privacy, enabling secure records and real-time audits. It powers Digital Public Assets (DPA) by converting government records like budgets, permits and IDs into immutable, verifiable digital assets while protecting sensitive details through encryption.",
    product_plans: plans("lumen", [
      ["Agency", 3500],
      ["Ministry", 8000],
      ["National", 15000],
    ]),
    highlights: highlights("lumen", [
      "Hybrid architecture: public proofs, private data",
      "Immutable ledger for government records",
      "Digital Public Assets (DPA)",
      "Real-time audits",
      "API-ready integration",
      "Sensitive details protected by encryption",
    ]),
    features: [
      { slug: "hybrid-ledger", title: "Hybrid ledger", desc: "Proofs go on a public chain while the records behind them stay on a private layer." },
      { slug: "digital-public-assets", title: "Digital Public Assets", desc: "Turn budgets, permits and IDs into verifiable digital assets." },
      { slug: "real-time-audits", title: "Real-time audits", desc: "Auditors check records as they are written, with no wait for period-end reports." },
      { slug: "api-integration", title: "API-ready integration", desc: "Agency systems write to and read from the ledger through documented APIs." },
    ],
    benefits: benefits("lumen", [
      ["Public trust", "Citizens and auditors can verify a record without seeing its sensitive details."],
      ["Tamper-evident records", "A changed budget line or permit stands out against its ledger entry."],
      ["Shorter audits", "Records are checked continuously, which shortens the yearly audit."],
    ]),
  },
  proofeasy: {
    product_id: "proofeasy",
    product_name: "ProofEasy",
    company_name: "ProofEasy Sdn Bhd",
    description:
      "A blockchain-powered verification platform for document and credential authentication. It cuts verification time from days to seconds and gives immutable proof of authenticity for certificates, licences and critical documents. Government agencies, educational institutions and enterprises use it to keep data integrity and combat counterfeiting.",
    product_plans: plans("proofeasy", [
      ["Starter", 800],
      ["Institution", 2200],
      ["Enterprise", 4500],
    ]),
    highlights: highlights("proofeasy", [
      "Verification time cut from days to seconds",
      "Immutable proof of authenticity",
      "Certificates, licences and critical documents",
      "Forgeries stopped at the point of checking",
      "Enterprise-grade platform",
      "Used by agencies, universities and enterprises",
    ]),
    features: [
      { slug: "instant-verification", title: "Instant verification", desc: "Anyone holding a document checks it against its blockchain record in seconds." },
      { slug: "immutable-records", title: "Immutable records", desc: "Each issued document is anchored on chain, so a later edit is detectable." },
      { slug: "fraud-prevention", title: "Fraud prevention", desc: "Forged or altered certificates fail the check before they are accepted." },
      { slug: "document-types", title: "Certificates, licences and records", desc: "One platform for academic certificates, professional licences and other critical documents." },
    ],
    benefits: benefits("proofeasy", [
      ["Days become seconds", "Employers and agencies stop waiting on manual confirmation from the issuer."],
      ["Less counterfeiting", "A document that fails verification is worth nothing to a forger."],
      ["Data integrity", "Issuers keep one authoritative record of everything they have issued."],
    ]),
  },
  mycert: {
    product_id: "mycert",
    product_name: "myCert",
    company_name: "MIMOS Berhad",
    description:
      "An integrated digital certificate platform that automates complex certificate processes. It streamlines certificate management through digital signing and removes time-consuming manual workflows.",
    product_plans: plans("mycert", [
      ["Basic", 600],
      ["Professional", 1800],
      ["Enterprise", 3200],
    ]),
    highlights: highlights("mycert", [
      "Digital signing",
      "Certificate management in one place",
      "Automated issuance processes",
      "Manual paper rounds removed",
      "Integrates with the systems that hold certificate data",
      "Developed by MIMOS Berhad",
    ]),
    features: [
      { slug: "digital-signing", title: "Digital signing", desc: "Sign certificates digitally, each signature bound to its issuer." },
      { slug: "certificate-management", title: "Certificate management", desc: "Issue, track and revoke certificates from one console." },
      { slug: "process-automation", title: "Process automation", desc: "Multi-step approval and issuance runs on its own once configured." },
      { slug: "system-integration", title: "System integration", desc: "Connect the systems that hold certificate data and issue from them directly." },
    ],
    benefits: benefits("mycert", [
      ["Time saved", "Signing no longer waits on paper to travel between desks."],
      ["Fewer errors", "Data flows from the source system, so certificates are never retyped by hand."],
      ["Verifiable signatures", "Recipients and third parties can confirm who signed a certificate and when."],
    ]),
  },
  eitt: {
    product_id: "eitt",
    product_name: "EITT",
    company_name: "Zanko Sdn Bhd",
    description:
      "Encode Integrated Tracking & Traceability (EITT) is an advanced track-and-trace solution combining proven traceability technologies with blockchain to deliver product visibility, authenticity and operational efficiency. It offers customisable, modular features tailored to each user's needs while safeguarding data integrity and preventing counterfeiting.",
    product_plans: plans("eitt", [
      ["Module", 1500],
      ["Suite", 4200],
      ["Enterprise", 7500],
    ]),
    highlights: highlights("eitt", [
      "Product visibility across the chain",
      "Authenticity verification",
      "Customisable, modular features",
      "Counterfeiting prevention",
      "Data integrity safeguarded on blockchain",
      "Proven traceability technologies",
    ]),
    features: [
      { slug: "product-visibility", title: "Product visibility", desc: "See where each product is and where it has been, in one view." },
      { slug: "authenticity", title: "Authenticity verification", desc: "Check a product's identity against its recorded history before it is sold." },
      { slug: "modular-features", title: "Modular features", desc: "Choose the tracking modules each operation needs and add more later." },
      { slug: "operational-data", title: "Operational data", desc: "Movement records become reports on throughput, delays and stock." },
    ],
    benefits: benefits("eitt", [
      ["Counterfeits stopped", "Fake products fail the authenticity check before they reach buyers."],
      ["Fits each operation", "Features are tailored to each user's needs, one module at a time."],
      ["Efficient operations", "Tracking data shows where products are held up and why."],
    ]),
  },
};
