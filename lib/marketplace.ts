/**
 * MBI Marketplace: the backend contract, the official categories, the category parser, the RM price
 * formatter and the two fetch helpers. Isomorphic: the catalog's Server Component and the client
 * specification sheet both import it, so nothing here may touch server-only APIs.
 *
 * With NEXT_PUBLIC_API_URL set, the helpers call the backend:
 *   POST {API}/products                  the product list            (Product[])
 *   GET  {API}/products/full/:productId  the specification sheet     (FullProductResponse)
 * Without it they answer from the seven MBI ecosystem products in ./marketplace-seed.ts.
 */
import { SEED_FULL_PRODUCTS, SEED_PRODUCTS } from "./marketplace-seed";

// ── The backend contract ────────────────────────────────────────────────────

export type Product = {
  product_id: string;
  product_name: string;
  description: string;
  categories: string; // JSON array string or comma-separated string
  company_name: string;
  min_price: string;
  max_price: string;
  status: string;
  product_logo_url: string | null;
};

export type FullProductResponse = {
  product_id: string;
  product_name: string;
  description: string;
  company_name: string;
  product_plans: { plan_id: string; name: string; price: number }[];
  highlights: { product_highlight_id: string; highlight_text: string }[];
  features: { slug: string; title: string; desc: string }[];
  benefits: { product_benefit_id: string; title: string; description: string }[];
};

// ── Categories ──────────────────────────────────────────────────────────────

/** The official MBI categories, "All" first, in the order the directory lists them. */
export const CATEGORIES = [
  "All",
  "Blockchain Infrastructure",
  "Blockchain Platform",
  "Smart Contract Platform",
  "Digital Asset Management",
  "Identity and KYC",
  "Supply Chain",
  "Tokenization",
  "Payment and Settlement",
  "Custody and Wallet",
  "Data and Analytics",
  "Security and Compliance",
  "Developer Tools",
  "Oracle Services",
  "Interoperability",
  "NFT and Digital Collectibles",
  "Gaming and Metaverse",
  "DAO and Governance",
  "Marketplace",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

// "Identity & KYC", "identity and kyc" and "Identity and KYC" are one category
const categoryKey = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const CATEGORY_BY_KEY = new Map<string, Category>(CATEGORIES.slice(1).map((c) => [categoryKey(c), c]));

/** The official category a backend label names; a label outside the list files under "Other". */
export function canonicalCategory(label: string): Category | null {
  const key = categoryKey(label);
  if (!key) return null;
  return CATEGORY_BY_KEY.get(key) ?? "Other";
}

/**
 * Reads `Product.categories`, which the backend sends either as a JSON array string
 * ('["Supply Chain","Interoperability"]') or comma-separated ("Supply Chain, Interoperability").
 * Returns official category names, deduplicated, in the order given.
 */
export function parseCategories(raw: string | null | undefined): Category[] {
  const text = (raw ?? "").trim();
  if (!text) return [];
  let parts: unknown[] | null = null;
  if (text.startsWith("[")) {
    try {
      const value: unknown = JSON.parse(text);
      if (Array.isArray(value)) parts = value;
    } catch {
      // malformed JSON: read it as a comma-separated list below
    }
  }
  const labels = (parts ?? text.replace(/^\[|\]$/g, "").split(",")).flatMap((part) =>
    typeof part === "string" ? [part.replace(/^[\s"']+|[\s"']+$/g, "")] : [],
  );
  const out: Category[] = [];
  for (const label of labels) {
    const category = canonicalCategory(label);
    if (category && !out.includes(category)) out.push(category);
  }
  return out;
}

// ── Prices ──────────────────────────────────────────────────────────────────

const RINGGIT = new Intl.NumberFormat("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const NBSP = String.fromCharCode(0xa0);

/** A price as the backend may send it ("1500", "1,500.00", "RM 1500", 1500), or null when empty or unreadable. */
export function parsePrice(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const digits = value.replace(/rm|myr|,|\s/gi, "");
  if (!digits) return null;
  const amount = Number(digits);
  return Number.isFinite(amount) ? amount : null;
}

/** "RM 1,500.00", the space a no-break space so the amount never wraps away from its currency. */
export function formatRM(amount: number): string {
  return `RM${NBSP}${RINGGIT.format(amount)}`;
}

/**
 * Both empty: "RM 0.00". One given, or both equal: "RM 1,500.00".
 * A range: "RM 1,500.00 – RM 8,500.00" (low to high, whichever order the backend sent them in).
 */
export function formatPriceRange(min: string | number | null | undefined, max: string | number | null | undefined): string {
  const a = parsePrice(min);
  const b = parsePrice(max);
  if (a === null && b === null) return formatRM(0);
  if (a === null || b === null || a === b) return formatRM((a ?? b) as number);
  return `${formatRM(Math.min(a, b))} – ${formatRM(Math.max(a, b))}`;
}

/** The "starting from" figure the price sorts use: the lower of the two prices, 0 when neither is set. */
export function startingPrice(product: Pick<Product, "min_price" | "max_price">): number {
  const a = parsePrice(product.min_price);
  const b = parsePrice(product.max_price);
  if (a === null && b === null) return 0;
  return Math.min(a ?? Infinity, b ?? Infinity);
}

// ── Listing ─────────────────────────────────────────────────────────────────

export function isActive(product: Pick<Product, "status">): boolean {
  return (product.status ?? "").trim().toUpperCase() === "ACTIVE";
}

/** Two-digit index for counts and row numbers: 7 -> "07". */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/** A listed product as the catalog shows it: its categories read, its price range formatted once. */
export type CatalogItem = Product & {
  categoryList: Category[];
  /** the formatted range, "RM 1,500.00 – RM 8,500.00" */
  priceLabel: string;
  /** the starting price, for the price sorts */
  from: number;
};

export function toCatalogItem(product: Product): CatalogItem {
  const categoryList = parseCategories(product.categories);
  return {
    ...product,
    // a product filed under nothing still has a shelf: "Other"
    categoryList: categoryList.length ? categoryList : ["Other"],
    priceLabel: formatPriceRange(product.min_price, product.max_price),
    from: startingPrice(product),
  };
}

/** The second action wherever the marketplace offers Get Started (a page of the main site, not of this app). */
export const CONTACT_SALES = { label: "Contact Sales", href: "/contact-us" } as const;

export const SORTS = [
  { id: "featured", label: "Featured", spotlight: "Featured" },
  { id: "price-asc", label: "Price: Low to High", spotlight: "Lowest price" },
  { id: "price-desc", label: "Price: High to Low", spotlight: "Highest price" },
  { id: "name", label: "Name (A–Z)", spotlight: "A–Z" },
] as const;

export type SortKey = (typeof SORTS)[number]["id"];

const byName = (a: CatalogItem, b: CatalogItem) =>
  a.product_name.localeCompare(b.product_name, "en", { sensitivity: "base" });

/** "Featured" keeps the backend's own order; the price sorts read the starting price, ties by name. */
export function sortItems<T extends CatalogItem>(items: readonly T[], sort: SortKey): T[] {
  const out = [...items];
  if (sort === "price-asc") out.sort((a, b) => a.from - b.from || byName(a, b));
  else if (sort === "price-desc") out.sort((a, b) => b.from - a.from || byName(a, b));
  else if (sort === "name") out.sort(byName);
  return out;
}

/** The search box's words, lower case, "&" read as "and", stray punctuation trimmed. */
export function searchTerms(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/&/g, " and ")
    .split(/\s+/)
    .map((term) => term.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""))
    .filter(Boolean);
}

/** Every word must appear in the product's name, company, categories or description. */
export function matchesSearch(item: CatalogItem, terms: readonly string[]): boolean {
  if (!terms.length) return true;
  const haystack = [item.product_name, item.company_name, item.categoryList.join(" "), item.description]
    .join(" ")
    .toLowerCase()
    .replace(/&/g, " and ");
  return terms.every((term) => haystack.includes(term));
}

// ── Fetching ────────────────────────────────────────────────────────────────

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").trim().replace(/\/+$/, "");
const TIMEOUT_MS = 10_000;

/** True when no API is configured: the marketplace lists its seed products. */
export const usingSeedData = API_URL === "";

export class MarketplaceError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "MarketplaceError";
    this.status = status;
  }
}

function withTimeout(signal?: AbortSignal): AbortSignal {
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  return signal && typeof AbortSignal.any === "function" ? AbortSignal.any([signal, timeout]) : (signal ?? timeout);
}

type Json = Record<string, unknown>;
const isRecord = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown, fallback = "") =>
  typeof v === "string" ? v : typeof v === "number" && Number.isFinite(v) ? String(v) : fallback;

// the response body is the list itself, or the list under `data` or `products`
function listOf(body: unknown): unknown[] | null {
  if (Array.isArray(body)) return body;
  if (isRecord(body)) {
    if (Array.isArray(body.data)) return body.data;
    if (Array.isArray(body.products)) return body.products;
  }
  return null;
}

// a trust boundary: every field is checked and coerced to the contract, a row without id or name is dropped
function toProduct(row: unknown): Product | null {
  if (!isRecord(row)) return null;
  const id = text(row.product_id);
  const name = text(row.product_name);
  if (!id || !name) return null;
  return {
    product_id: id,
    product_name: name,
    description: text(row.description),
    categories: Array.isArray(row.categories) ? JSON.stringify(row.categories) : text(row.categories),
    company_name: text(row.company_name),
    min_price: text(row.min_price),
    max_price: text(row.max_price),
    status: text(row.status),
    product_logo_url: text(row.product_logo_url) || null,
  };
}

function toFullProduct(body: unknown): FullProductResponse | null {
  const row = isRecord(body) && isRecord(body.data) ? body.data : body;
  if (!isRecord(row)) return null;
  const id = text(row.product_id);
  const name = text(row.product_name);
  if (!id || !name) return null;
  const rows = (v: unknown) => (Array.isArray(v) ? v.filter(isRecord) : []);
  return {
    product_id: id,
    product_name: name,
    description: text(row.description),
    company_name: text(row.company_name),
    product_plans: rows(row.product_plans)
      .map((p, i) => ({ plan_id: text(p.plan_id, `plan-${i}`), name: text(p.name), price: parsePrice(text(p.price)) ?? 0 }))
      .filter((p) => p.name),
    highlights: rows(row.highlights)
      .map((h, i) => ({ product_highlight_id: text(h.product_highlight_id, `highlight-${i}`), highlight_text: text(h.highlight_text) }))
      .filter((h) => h.highlight_text),
    features: rows(row.features)
      .map((f, i) => ({ slug: text(f.slug, `feature-${i}`), title: text(f.title), desc: text(f.desc) }))
      .filter((f) => f.title),
    benefits: rows(row.benefits)
      .map((b, i) => ({ product_benefit_id: text(b.product_benefit_id, `benefit-${i}`), title: text(b.title), description: text(b.description) }))
      .filter((b) => b.title),
  };
}

/** Every product the backend lists (active or not); the seed products when no API is configured. */
export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  if (usingSeedData) return SEED_PRODUCTS;
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: "{}",
    signal: withTimeout(signal),
  });
  if (!res.ok) throw new MarketplaceError(`POST /products answered ${res.status}`, res.status);
  const list = listOf(await res.json());
  if (!list) throw new MarketplaceError("POST /products returned no product list");
  return list.map(toProduct).filter((p): p is Product => p !== null);
}

/** The seed's specification sheet when no API is configured, so the sheet opens without a loading state. */
export function seedFullProduct(productId: string): FullProductResponse | undefined {
  return usingSeedData ? SEED_FULL_PRODUCTS[productId] : undefined;
}

/** One product's specification sheet: plans, highlights, features and benefits. */
export async function fetchFullProduct(productId: string, signal?: AbortSignal): Promise<FullProductResponse> {
  if (usingSeedData) {
    const seed = SEED_FULL_PRODUCTS[productId];
    if (!seed) throw new MarketplaceError(`No specification sheet for ${productId}`, 404);
    return seed;
  }
  const res = await fetch(`${API_URL}/products/full/${encodeURIComponent(productId)}`, {
    headers: { Accept: "application/json" },
    signal: withTimeout(signal),
  });
  if (!res.ok) throw new MarketplaceError(`GET /products/full/${productId} answered ${res.status}`, res.status);
  const full = toFullProduct(await res.json());
  if (!full) throw new MarketplaceError(`GET /products/full/${productId} returned no product`);
  return full;
}
