import { useEffect, useState } from "react";

import type {
  CacheState,
  CacheNode,
  TerminalLog,
} from "../types/cache";

import {
  getCacheState,
  putCache,
  getCache,
  deleteCache,
} from "../services/cacheApi";

export function useCache() {
  const [cacheState, setCacheState] = useState<CacheState | null>(null);

  const [selectedNode, setSelectedNode] = useState<CacheNode | null>(null);

  const [logs, setLogs] = useState<TerminalLog[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  async function refresh() {
    try {
      setLoading(true);

      const data = await getCacheState();

      setCacheState(data);

      // Keep selection valid after refresh
      if (selectedNode) {
        const updatedNode =
          data.order.find((node) => node.key === selectedNode.key) ?? null;

        setSelectedNode(updatedNode);
      }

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

  function addLog(
    operation: string,
    key: string,
    message: string
  ) {
    const time = new Date().toLocaleTimeString();

    setLogs((prev) => [
      {
        id: Date.now(),
        time,
        operation,
        key,
        message,
      },
      ...prev,
    ]);
  }

  function selectNode(node: CacheNode) {
    setSelectedNode(node);
  }

  async function put(
    key: string,
    value: string,
    ttl?: number
  ) {
    try {
      await putCache({
        key,
        value,
        ttl,
      });

      addLog("PUT", key, "Stored successfully");

      await refresh();
    } catch (err) {
      console.error(err);

      addLog("PUT", key, "Failed");

      throw err;
    }
  }

  async function get(key: string) {
    try {
      const data = await getCache(key);

      addLog("GET", key, "HIT");

      await refresh();

      return data;
    } catch (err) {
      console.error(err);

      addLog("GET", key, "MISS");

      throw err;
    }
  }

  async function remove(key: string) {
    try {
      await deleteCache(key);

      addLog("DELETE", key, "Deleted");

      await refresh();
    } catch (err) {
      console.error(err);

      addLog("DELETE", key, "Key not found");

      throw err;
    }
  }

  function clearLogs() {
    setLogs([]);
  }

  return {
    cacheState,

    selectedNode,

    logs,

    loading,

    error,

    refresh,

    put,

    get,

    remove,

    selectNode,

    clearLogs,
  };
}