import { useEffect, useState } from "react";

import type { CacheState } from "../types/cache";

import { getCacheState } from "../services/cacheApi";

export function useCache() {
  const [cacheState, setCacheState] = useState<CacheState | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  async function refresh() {
    try {
      setLoading(true);

      const data = await getCacheState();

      setCacheState(data);

      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  return {
    cacheState,
    loading,
    error,
    refresh,
  };
}