"use client";

import { useEffect, useState } from "react";
import { fetchFullProduct, seedFullProduct, type FullProductResponse } from "@/lib/marketplace";

// sheets already read this visit: opening a listing twice asks the backend once
const sheets = new Map<string, FullProductResponse>();

type Result = { id: string; data?: FullProductResponse; error?: unknown };

/**
 * One listing's specification sheet (GET /products/full/:id). The seed's sheets and the sheets already
 * read come at once, with no loading state; any other is fetched when the listing opens, and a listing
 * closed before its sheet arrives cancels the request.
 */
export function useFullProduct(id: string | null) {
  const known = id ? (seedFullProduct(id) ?? sheets.get(id)) : undefined;
  const [result, setResult] = useState<Result | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!id || known) return;
    const controller = new AbortController();
    fetchFullProduct(id, controller.signal).then(
      (data) => {
        sheets.set(id, data);
        setResult({ id, data });
      },
      (error: unknown) => {
        if (!controller.signal.aborted) setResult({ id, error });
      },
    );
    return () => controller.abort();
  }, [id, known, attempt]);

  const mine = result && result.id === id ? result : null;
  const data = known ?? mine?.data;
  const error = data ? undefined : mine?.error;

  return {
    data,
    error,
    loading: !!id && !data && !error,
    retry: () => {
      setResult(null);
      setAttempt((n) => n + 1);
    },
  };
}
