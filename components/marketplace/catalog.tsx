import { cache } from "react";
import { fetchProducts, isActive, pad2, toCatalogItem, usingSeedData } from "@/lib/marketplace";
import { MarketplaceShell } from "./marketplace-shell";

/**
 * The listed products: every product the backend returns whose status reads ACTIVE. Read once per
 * request, so the header's count and the catalog share one call. The call is never cached across
 * requests: a listing the backend withdraws leaves the marketplace on the next visit.
 */
const getActiveProducts = cache(async () => (await fetchProducts()).filter(isActive));

/** The catalog: the active products, handed to the client shell that searches, sorts and inspects them. */
export async function Catalog() {
  const products = await getActiveProducts();
  return <MarketplaceShell items={products.map(toCatalogItem)} seed={usingSeedData} />;
}

/** The header's count ("07"), or "--" when the backend cannot be read (the catalog says why). */
export async function ActiveCount() {
  const count = await getActiveProducts().then(
    (products) => pad2(products.length),
    () => "--",
  );
  return <>{count}</>;
}
