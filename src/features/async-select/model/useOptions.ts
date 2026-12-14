import { useEffect, useState } from "react";

import type { Choice, LoadOptions } from "./types.js";

type SearchStatus = "busy" | "failed" | "more" | "done";

/** Keeps earlier pages available while loading or retrying the next page. */
export function useOptions(load: LoadOptions, delay: number, enabled: boolean) {
  const [query, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [retryCount, setRetryCount] = useState(0);

  const [items, setItems] = useState<readonly Choice[]>([]);
  const [status, setStatus] = useState<SearchStatus>("busy");

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function loadPage() {
      try {
        const result = await load(query, page, signal);

        // A shared cache may finish the request even after this search was cancelled.
        if (signal.aborted) return;

        setItems((previous) =>
          page === 1 ? result.items : [...previous, ...result.items],
        );
        setStatus(result.more ? "more" : "done");
      } catch {
        if (!signal.aborted) setStatus("failed");
      }
    }

    setStatus("busy");
    const timer = setTimeout(loadPage, page === 1 ? delay : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [load, query, page, retryCount, enabled, delay]);

  function setQuery(text: string) {
    setSearchText(text);
    setPage(1);
    setItems([]);
    setStatus("busy");
  }

  return {
    query,
    setQuery,
    items,
    status,
    loadMore: () => setPage((current) => current + 1),
    retry: () => setRetryCount((count) => count + 1),
  };
}
